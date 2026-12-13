import { spawn } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { tmpdir } from 'node:os';

// Run from the project root against a seeded local test server.
const base = new URL(process.argv[2] ?? 'http://127.0.0.1:3000');
if (!['localhost', '127.0.0.1'].includes(base.hostname) || base.protocol !== 'http:' || base.username || base.password) {
  throw new Error('Regression requires a loopback test server');
}
const records = [];
const emit = (kind, data) => {
  const entry = { kind, ...data };
  records.push(entry);
  console.log(JSON.stringify(entry));
};
const sleep = (ms) => new Promise(ok => setTimeout(ok, ms));
async function until(fn, label, timeout = 10000) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    const result = await fn();
    if (result) return result;
    await sleep(60);
  }
  throw new Error('Timed out waiting for ' + label);
}

const profile = await mkdtemp(join(tmpdir(), 'hicare-07-chrome-'));
const defaultChrome = {
  win32: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  darwin: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  linux: 'google-chrome',
};
const chrome = spawn(process.env.HICARE_STAGE07_CHROME ?? defaultChrome[process.platform], [
  '--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + profile,
  '--no-first-run', '--no-default-browser-check', '--disable-background-networking',
  '--disable-extensions', '--disable-sync', '--no-proxy-server', '--disable-gpu',
  ...(process.env.HICARE_STAGE07_CHROME_NO_SANDBOX === '1' ? ['--no-sandbox'] : []),
  'about:blank',
], { stdio: 'ignore', windowsHide: true });

class BrowserConnection {
  constructor(url) {
    this.socket = new WebSocket(url);
    this.ready = new Promise((ok, fail) => {
      this.socket.addEventListener('open', ok, { once: true });
      this.socket.addEventListener('error', fail, { once: true });
    });
    this.sequence = 0;
    this.pending = new Map();
    this.handlers = new Map();
    this.socket.addEventListener('message', (event) => {
      const response = JSON.parse(event.data);
      if (response.id) {
        const handler = this.pending.get(response.id);
        if (handler) {
          this.pending.delete(response.id);
          if (response.error) handler.fail(new Error(response.error.message));
          else handler.ok(response.result);
        }
      } else {
        for (const handler of this.handlers.get(response.method) ?? []) handler(response.params);
      }
    });
  }

  on(name, handler) {
    const handlers = this.handlers.get(name) ?? [];
    handlers.push(handler);
    this.handlers.set(name, handlers);
    return () => handlers.splice(handlers.indexOf(handler), 1);
  }

  async send(method, params = {}) {
    await this.ready;
    const id = ++this.sequence;
    return await new Promise((ok, fail) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        fail(new Error(method + ' timed out'));
      }, 20000);
      this.pending.set(id, {
        ok: value => { clearTimeout(timer); ok(value); },
        fail: error => { clearTimeout(timer); fail(error); },
      });
      this.socket.send(JSON.stringify({ id, method, params }));
    });
  }
}

let browser;
let browserSpawnError;
chrome.once('error', error => { browserSpawnError = error; });
const testWrites = process.env.HICARE_STAGE07_WRITE === '1';
const expectsVerified = process.env.HICARE_STAGE07_VERIFIED === '1';
const doctorSlug = process.env.HICARE_STAGE07_DOCTOR ?? 'dr-ahmed-elmansouri';
const departmentSlug = process.env.HICARE_STAGE07_DEPARTMENT ?? 'cardiology';
const unavailableDepartment = process.env.HICARE_STAGE07_EMPTY_DEPARTMENT;
const mode = process.argv[3] ?? 'all';
if (!['all', 'matrix', 'journeys', 'perf', 'smoke'].includes(mode)) {
  throw new Error('Expected browser test mode all, matrix, journeys, perf, or smoke');
}
let failureCount = 0;
const routeSuffixes = [
  '', '/about', '/departments', '/departments/' + departmentSlug, '/doctors',
  '/doctors/' + doctorSlug, '/services', '/booking', '/emergency', '/articles',
  '/articles/preventive-heart-checkup-guide', '/faq', '/contact', '/privacy',
];
const locales = ['ar', 'en'];
const widths = [360, 768, 1440];
const target = (path) => new URL(path, base).href;

try {
  const port = await until(async () => {
    if (browserSpawnError) throw browserSpawnError;
    return (await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '')).split('\n')[0];
  }, 'fresh Chrome debugger');
  const debuggerUrl = 'http://127.0.0.1:' + port;
  const version = await fetch(debuggerUrl + '/json/version', { signal: AbortSignal.timeout(5000) }).then(response => response.json());
  const controller = new BrowserConnection(version.webSocketDebuggerUrl);
  await controller.send('Browser.getVersion');
  const { targetId } = await controller.send('Target.createTarget', { url: 'about:blank' });
  controller.socket.close();
  const page = await fetch(debuggerUrl + '/json/list').then(response => response.json()).then(pages => pages.find(item => item.id === targetId));
  browser = new BrowserConnection(page.webSocketDebuggerUrl);
  await browser.send('Page.enable');
  await browser.send('Network.enable');
  await browser.send('Network.setBypassServiceWorker', { bypass: true });
  const externalOrigins = new Set();
  const externalNavigations = [];
  const uncaught = new Map();
  let currentPath = '';
  browser.on('Runtime.exceptionThrown', () => {
    uncaught.set(currentPath, (uncaught.get(currentPath) ?? 0) + 1);
  });
  await browser.send('Runtime.enable');
  browser.on('Fetch.requestPaused', ({requestId, request, resourceType}) => {
    const origin = new URL(request.url).origin;
    const blocked = origin !== base.origin;
    if (blocked) {
      externalOrigins.add(origin);
      if (resourceType === 'Document') externalNavigations.push(request.url);
    }
    const method = blocked ? 'Fetch.failRequest' : 'Fetch.continueRequest';
    browser.send(method, blocked ? { requestId, errorReason: 'BlockedByClient' } : { requestId }).catch(() => {});
  });
  await browser.send('Fetch.enable', { patterns: [{ urlPattern: 'http*' }] });
  await browser.send('Page.addScriptToEvaluateOnNewDocument', { source: '(' + (() => {
    window.stage07Blocked = [];
    document.addEventListener('click', event => {
      const anchor = event.target instanceof Element && event.target.closest('a[href]');
      if (!anchor) return;
      const link = new URL(anchor.href);
      if (link.origin === location.origin) return;
      event.preventDefault();
      window.stage07Blocked.push(anchor.href);
    }, true);
  }) + ')();' });

  async function run(fn, ...args) {
    const expression = '(' + fn + ')(...' + JSON.stringify(args) + ')';
    const evaluated = await browser.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (evaluated.exceptionDetails) throw new Error(evaluated.exceptionDetails.text);
    return evaluated.result.value;
  }

  async function viewport(width, height = width < 500 ? 800 : 900, mobile = width < 500) {
    await browser.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
  }

  async function navigate(path) {
    currentPath = path.split('?')[0];
    let loaded = false;
    let status;
    const offStatus = browser.on('Network.responseReceived', (params) => {
      if (params.type === 'Document') status = params.response.status;
    });
    const offLoad = browser.on('Page.loadEventFired', () => { loaded = true; });
    try {
      await browser.send('Page.navigate', { url: target(path) });
      await until(() => loaded, 'page load at ' + currentPath, 25000);
      return status;
    } finally {
      offLoad();
      offStatus();
    }
  }

  async function pressTab() {
    const params = { key: 'Tab', code: 'Tab', windowsVirtualKeyCode: 9, nativeVirtualKeyCode: 9 };
    await browser.send('Input.dispatchKeyEvent', { type: 'keyDown', ...params });
    await browser.send('Input.dispatchKeyEvent', { type: 'keyUp', ...params });
  }

  async function waitPath(path, search = null) {
    return await until(() => run((path, search) => location.pathname === path && (search === null || location.search === search) && !!document.querySelector('h1'), path, search), path);
  }

  async function perCase(name, inputs, fn) {
    try {
      const result = await fn();
      const failed = result.passed === false || result.casePassed === false || result.issue?.length || result.axe?.violations.length;
      if (failed) failureCount++;
      emit(name, { ...inputs, ...result });
    } catch (error) {
      failureCount++;
      emit(name, { ...inputs, failure: error.message });
    }
  }

  emit('configuration', { browser: version.Browser, node: process.version, base: base.origin, testWrites, expectsVerified, doctorSlug, departmentSlug, unavailableDepartment, mode });

  if (mode === 'all' || mode === 'matrix') {
    const pnpmDirectory = resolve('node_modules/.pnpm');
    const axeName = (await readdir(pnpmDirectory)).find(name => name.startsWith('axe-core@'));
    const axe = await readFile(join(pnpmDirectory, axeName, 'node_modules', 'axe-core', 'axe.min.js'), 'utf8');
    for (const width of widths) {
      await viewport(width);
      for (const locale of locales) {
        for (const suffix of routeSuffixes) {
          const path = '/' + locale + suffix;
          await perCase('route', { width, locale, path }, async () => {
            const status = await navigate(path);
            const dom = await run(() => {
              const html = document.documentElement;
              const nav = document.querySelector('header nav');
              const absolute = selector => [...document.querySelectorAll(selector)].map(item => item.href ? new URL(item.href).pathname : item.content);
              return {
                lang: html.lang, dir: html.dir, innerWidth: window.innerWidth, width: html.clientWidth, scrollWidth: html.scrollWidth,
                main: document.querySelectorAll('main').length, h1: document.querySelectorAll('main h1').length,
                title: Boolean(document.title), description: absolute('meta[name="description"]').some(Boolean),
                noindex: absolute('meta[name="robots"]').some(content => /\bnoindex\b/i.test(content)),
                canonical: absolute('link[rel="canonical"]'), ar: absolute('link[hreflang="ar"]'), en: absolute('link[hreflang="en"]'),
                navigationLinks: nav?.querySelectorAll('a').length ?? 0,
                mainStyledNodes: document.querySelectorAll('main [class],main [style]').length,
              };
            });
            const issue = [];
            if (status !== 200) issue.push('status');
            if (dom.lang !== locale || dom.dir !== (locale === 'ar' ? 'rtl' : 'ltr')) issue.push('lang-dir');
            if (dom.innerWidth !== width) issue.push('viewport');
            if (dom.scrollWidth > dom.width) issue.push('overflow');
            if (dom.main !== 1 || dom.h1 !== 1 || dom.navigationLinks === 0) issue.push('landmarks');
            if (!dom.title || !dom.description || !dom.canonical.includes(path) || (!dom.noindex && (!dom.ar.includes('/ar' + suffix) || !dom.en.includes('/en' + suffix)))) issue.push('metadata');
            if (dom.mainStyledNodes !== 0) issue.push('inline-main-style');
            const evidence = { status, ...dom, issue };
            if (width !== 1440) return evidence;
            await browser.send('Runtime.evaluate', { expression: axe + '\n;true' });
            const audit = await run(async () => {
              const axe = globalThis.axe;
              const report = await axe.run({ runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } });
              const describe = entry => ({ id: entry.id, impact: entry.impact, targets: entry.nodes.slice(0, 4).map(node => node.target) });
              return { version: axe.version, violations: report.violations.map(describe), incomplete: report.incomplete.map(describe) };
            });
            return { ...evidence, axe: audit };
          });
        }
      }
    }
    await perCase('index', {}, async () => {
      const root = await fetch(target('/'), { redirect: 'manual' });
      const robots = await fetch(target('/robots.txt'), { redirect: 'manual' });
      const sitemap = await fetch(target('/sitemap.xml'), { redirect: 'manual' });
      const robotBody = await robots.text();
      const sitemapBody = await sitemap.text();
      const paths = [...sitemapBody.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => new URL(match[1]).pathname);
      const privacyNoIndex = await fetch(target('/ar/privacy')).then(r => r.text()).then(html => /<meta[^>]+name="robots"[^>]+content="[^"]*noindex/i.test(html));
      const expectedSuffixes = privacyNoIndex ? routeSuffixes.filter(path => path !== '/privacy') : routeSuffixes;
      const absentTemplatePaths = locales.flatMap(locale => expectedSuffixes.map(path => '/' + locale + path)).filter(path => !paths.includes(path));
      const unexpectedPrivacy = privacyNoIndex ? paths.filter(path => path.endsWith('/privacy')) : [];
      const blocksAdmin = /Disallow:\s*\/admin\b/.test(robotBody);
      const blocksApi = /Disallow:\s*\/api\b/.test(robotBody);
      const rootTarget = new URL(root.headers.get('location') ?? '/', base).pathname;
      return {
        passed: [307, 308].includes(root.status) && rootTarget === '/ar' && robots.ok && blocksAdmin && blocksApi && sitemap.ok && absentTemplatePaths.length === 0 && unexpectedPrivacy.length === 0,
        rootStatus: root.status, rootTarget, robots: robots.status, blocksAdmin, blocksApi,
        sitemap: sitemap.status, sitemapCount: paths.length, absentTemplatePaths, privacyNoIndex, unexpectedPrivacy,
      };
    });
  }

  if (mode === 'all' || mode === 'journeys') {
    for (const width of [360, 1440]) {
      await viewport(width);
      for (const locale of locales) {
        const root = '/' + locale;
        await perCase('search', { locale, width }, async () => {
          const doctorsPath = root + '/doctors';
          const readResults = () => run(() => [...new Set([...document.querySelectorAll('main h2 a, main h3 a, main ul a')].map(a => new URL(a.href).pathname))].filter(path => /\/doctors\/[^/]+$/.test(path)));
          await navigate(doctorsPath);
          const all = await readResults();
          const keys = [];
          for (let step = 0; step < 25; step++) {
            await pressTab();
            keys.push(await run(() => {
              const active = document.activeElement;
              return { label: active.name || active.getAttribute('hreflang') || active.tagName, outlined: getComputedStyle(active).outlineStyle !== 'none' };
            }));
            if (keys.at(-1).label === 'BUTTON') break;
          }
          await navigate(doctorsPath + '?q=' + encodeURIComponent(locale === 'ar' ? 'Ahmed' : 'أَحْمَد'));
          const matched = await readResults();
          await navigate(doctorsPath + '?q=HC07_NO_MATCH_451');
          const absent = await readResults();
          const emptyAnnounced = await run(() => !!document.querySelector('main [role="status"], main [role="alert"]'));
          await navigate(doctorsPath + '?department=' + departmentSlug);
          const filterValues = await run(() => Object.fromEntries(['department', 'branch', 'specialty'].map(name => {
            const element = document.querySelector('select[name=' + name + ']');
            return [name, element ? Array.from(element.options).map(option => option.value).filter(Boolean) : []];
          })));
          let combined;
          for (const branch of filterValues.branch) {
            const combination = '?department=' + departmentSlug + '&branch=' + encodeURIComponent(branch);
            await navigate(doctorsPath + combination);
            const results = await readResults();
            if (results.length) {
              combined = { combination, results };
              break;
            }
          }
          const clear = await run(path => document.querySelector('main form a[href="' + path + '"]')?.getAttribute('href') ?? null, doctorsPath);
          if (clear) {
            await run(path => document.querySelector('main form a[href="' + path + '"]').click(), doctorsPath);
            await waitPath(doctorsPath, '');
          }
          const restored = await readResults();
          const articlePath = root + '/articles';
          await navigate(articlePath + '?q=HC07_NO_MATCH_451');
          const article = await run(() => ({ searchField: !!document.querySelector('main input[type=search]'), stillShowing: new Set([...document.querySelectorAll('main article h2 a')].map(link => link.getAttribute('href'))).size }));
          const casePassed = all.length > 0 && matched.some(path => path.endsWith('/' + doctorSlug)) && absent.length === 0 && emptyAnnounced && combined?.results.length > 0 && clear && restored.length === all.length && article.searchField && article.stillShowing === 0;
          return { casePassed: !!casePassed, all, matched, absent, emptyAnnounced, filters: Object.keys(filterValues).filter(name => filterValues[name].length > 0), combined, clear, restored, article, keyboard: keys };
        });

        await perCase('switch-language', { locale, width }, async () => {
          const alternate = locale === 'ar' ? 'en' : 'ar';
          const matrix = [];
          for (const suffix of routeSuffixes.filter(path => (path.match(/\//g) ?? []).length === 2)) {
            await navigate(root + suffix);
            const expected = '/' + alternate + suffix;
            const href = await run(other => document.querySelector('header a[hreflang="' + other + '"]')?.getAttribute('href') ?? null, alternate);
            if (href && new URL(href, base).pathname === expected) {
              await run(other => document.querySelector('header a[hreflang="' + other + '"]').click(), alternate);
              await waitPath(expected);
            }
            matrix.push({ suffix, href, expected, arrived: await run(() => location.pathname) });
          }
          return { matrix, passed: matrix.every(test => test.arrived === test.expected) };
        });

        await perCase('booking', { locale, width }, async () => {
          const bookingPath = root + '/booking';
          await navigate(root + '/doctors/' + doctorSlug);
          const profileLink = await run(() => [...document.querySelectorAll('main a[href*="/booking?"]')].map(a => a.getAttribute('href')).find(href => href.includes('doctor=')) ?? null);
          if (profileLink) {
            await run(href => document.querySelector('main a[href="' + href + '"]').click(), profileLink);
            await waitPath(bookingPath);
          } else await navigate(bookingPath + '?doctor=' + doctorSlug);
          const section = 'section[aria-labelledby="booking-whatsapp-heading"]';
          const bookingForm = 'section[aria-labelledby="booking-form-heading"] form';
          const readAppointment = () => run(section => {
            const container = document.querySelector(section);
            if (!container) return null;
            const doctor = container.querySelector('select[id$="-doctor"]');
            const link = container.querySelector('a[href^="https://wa.me/"]');
            const button = container.querySelector('button:not([disabled])');
            return {
              department: container.querySelector('select[id$="-department"]')?.value,
              doctor: doctor?.value,
              doctorOptions: doctor ? [...doctor.options].map(option => option.value).filter(Boolean) : [],
              locked: doctor?.disabled,
              link: link?.getAttribute('href'),
              button: !!button,
              explained: Boolean(container.querySelector('p[role="status"], p[role="alert"]')?.innerText.trim()),
            };
          }, section);
          const appointment = await readAppointment();
          await run(section => {
            const period = document.querySelector(section + ' select[id$="-period"]');
            if (period) { period.value = 'evening'; period.dispatchEvent(new Event('change', { bubbles: true })); }
          }, section);
          await sleep(125);
          const selectedAppointment = await readAppointment();
          let interceptedHref;
          if (selectedAppointment?.link) {
            interceptedHref = await run(section => {
              document.querySelector(section + ' a[href^="https://wa.me/"]').click();
              return window.stage07Blocked[0];
            }, section);
          } else if (selectedAppointment?.button) {
            const before = externalNavigations.length;
            await run(section => document.querySelector(section + ' button:not([disabled])').click(), section);
            interceptedHref = await until(() => externalNavigations.slice(before).find(url => new URL(url).hostname === 'wa.me'), 'intercepted WhatsApp navigation', 4000).catch(() => null);
          }
          const message = interceptedHref ? new URL(interceptedHref).searchParams.get('text') : null;
          const wasIntercepted = Boolean(interceptedHref && new URL(interceptedHref).hostname === 'wa.me');
          await navigate(root + '/departments/' + departmentSlug);
          const departmentLink = await run(() => [...document.querySelectorAll('main a[href*="/booking?"]')].map(a => a.getAttribute('href')).find(href => href.includes('department=')) ?? null);
          if (departmentLink) {
            await run(href => document.querySelector('main a[href="' + href + '"]').click(), departmentLink);
            await waitPath(bookingPath);
          } else await navigate(bookingPath + '?department=' + departmentSlug);
          const departmentAppointment = await readAppointment();
          if (unavailableDepartment) await navigate(bookingPath + '?department=' + unavailableDepartment);
          const unavailable = unavailableDepartment ? await readAppointment() : null;
          await navigate(bookingPath);
          await run(selector => document.querySelector(selector + ' button[type=submit]').click(), bookingForm);
          const rejected = await until(() => run(selector => Boolean(['patientName', 'phone', 'preferredPeriod'].every(name => document.querySelector(selector + ' [name=' + name + '][aria-invalid=true]'))), bookingForm), 'booking validation');
          let saved = null;
          if (testWrites && width === 1440) {
            await navigate(bookingPath + '?department=' + departmentSlug + '&doctor=' + doctorSlug);
            await run(selector => {
              function setText(name, value) {
                const control = document.querySelector(selector + ' input[name=' + name + ']');
                Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(control, value);
                control.dispatchEvent(new Event('input', { bubbles: true }));
              }
              function select(name, value) {
                const control = document.querySelector(selector + ' select[name=' + name + ']');
                control.value = value;
                control.dispatchEvent(new Event('change', { bubbles: true }));
              }
              select('preferredPeriod', 'evening');
              setText('patientName', 'HC07 Browser Regression Synthetic');
              setText('phone', '+12025550171');
            }, bookingForm);
            await sleep(100);
            await run(selector => document.querySelector(selector + ' button[type=submit]').click(), bookingForm);
            saved = await until(() => run(selector => {
              const section = document.querySelector(selector).closest('section');
              return section.querySelector('[role=status]') ? 'success' : section.querySelector('[role=alert]') ? 'error' : null;
            }, bookingForm), 'booking result');
          }
          const expectedChannel = expectsVerified === Boolean(selectedAppointment?.link || selectedAppointment?.button);
          return {
            passed: Boolean(profileLink && departmentLink && departmentAppointment?.doctorOptions.includes(doctorSlug) && appointment?.doctor === doctorSlug && appointment?.locked && rejected && expectedChannel && (expectsVerified ? wasIntercepted : selectedAppointment?.explained) && (saved === null || saved === 'success')),
            departmentLinkFound: !!departmentLink, departmentPrefilled: departmentAppointment?.department === departmentSlug, departmentDoctors: departmentAppointment?.doctorOptions,
            profileLinkFound: !!profileLink, doctorPrefilled: appointment?.doctor === doctorSlug && appointment?.locked,
            channelMatchedConfiguration: expectedChannel,
            blockedNotice: selectedAppointment?.explained, intercepted: wasIntercepted, missingPeriodBlocks: !appointment?.link && !appointment?.button, periodLocalized: message ? (locale === 'ar' ? message.includes('مساء') : /evening/i.test(message)) : null,
            appointmentNoContactFields: message ? !/HC07 Browser|2025550171|email|أعراض|symptom/i.test(message) : null,
            unavailableDepartment: unavailable ? { blocked: !unavailable.link && !unavailable.button, explained: unavailable.explained } : null,
            rejected, saved,
          };
        });

        await perCase('channels', { locale, width }, async () => {
          const paths = ['/emergency','/contact'];
          const outcomes = [];
          for (const path of paths) {
            await navigate(root + path);
            outcomes.push(await run(() => {
              const whatsapp = [...document.querySelectorAll('main a[href^="https://wa.me/"]')];
              const telephone = [...document.querySelectorAll('main a[href^="tel:"]')];
              for (const link of [...whatsapp, ...telephone]) link.click();
              return { whatsapp: whatsapp.length, telephone: telephone.length, intercepted: window.stage07Blocked.length, noAppointmentFields: whatsapp.every(link => !/department|doctor|preferred time|القسم|الطبيب|الفترة/iu.test(new URL(link.href).searchParams.get('text') ?? '')) };
            }));
          }
          const consistent = expectsVerified
            ? outcomes.every(item => item.intercepted > 0 && item.noAppointmentFields)
            : outcomes.every(item => item.intercepted === 0);
          return { outcomes, expectsVerified, passed: consistent };
        });
      }
    }
  }

  if (mode === 'all' || mode === 'perf') {
    await browser.send('Page.addScriptToEvaluateOnNewDocument', { source: '(' + (() => {
      const sample = { lcp: null, shifts: [], event: [] };
      window.stage07Performance = sample;
      const observe = (type, callback, options = {}) => new PerformanceObserver(list => list.getEntries().forEach(callback)).observe({ type, buffered: true, ...options });
      observe('largest-contentful-paint', entry => { sample.lcp = entry.startTime; });
      observe('layout-shift', entry => { if (!entry.hadRecentInput) sample.shifts.push([entry.startTime, entry.value]); });
      observe('event', entry => { if (entry.interactionId) sample.event.push([entry.interactionId, entry.duration]); }, { durationThreshold: 16 });
    }) + ')();' });
    const profileOptions = { width: 390, height: 844, latencyMs: 150, downloadBytesPerSecond: 200000, uploadBytesPerSecond: 93750, cpuSlowdown: 4, rounds: 3 };
    await viewport(profileOptions.width, profileOptions.height, true);
    await browser.send('Network.setCacheDisabled', { cacheDisabled: true });
    await browser.send('Network.emulateNetworkConditions', { offline: false, latency: profileOptions.latencyMs, downloadThroughput: profileOptions.downloadBytesPerSecond, uploadThroughput: profileOptions.uploadBytesPerSecond, connectionType: 'cellular4g' });
    await browser.send('Emulation.setCPUThrottlingRate', { rate: profileOptions.cpuSlowdown });
    emit('performance-profile', profileOptions);
    for (const locale of locales) {
      for (const suffix of ['', '/doctors', '/doctors/' + doctorSlug, '/booking', '/contact', '/emergency']) {
        const path = '/' + locale + suffix;
        for (let round = 1; round <= profileOptions.rounds; round++) {
          await perCase('performance', { locale, path, round }, async () => {
            const status = await navigate(path);
            await sleep(1000);
            await pressTab();
            await sleep(300);
            const result = await run(() => {
              const snapshot = window.stage07Performance;
              let start = 0, last = 0, current = 0, cls = 0;
              for (const [time, shift] of snapshot.shifts) {
                if (!current || time - last > 1000 || time - start > 5000) {
                  current = 0;
                  start = time;
                }
                current += shift;
                last = time;
                cls = Math.max(cls, current);
              }
              const navigation = performance.getEntriesByType('navigation')[0];
              return { lcpMs: snapshot.lcp, cls, cdpTabEventMs: snapshot.event.length ? Math.max(...snapshot.event.map(item => item[1])) : null, navigationTtfbMs: navigation.responseStart };
            });
            return { status, ...result };
          });
        }
      }
    }
  }

  emit('privacy-network', { blockedExternalRequestOrigins: [...externalOrigins], pagesWithUncaughtExceptions: Object.fromEntries(uncaught) });
  emit('summary', { failedCases: failureCount });
  const resultsDir = resolve('tests/stage07/results');
  await mkdir(resultsDir, { recursive: true });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  await writeFile(join(resultsDir, `${stamp}.json`), JSON.stringify(records, null, 2) + '\n', 'utf8');
  if (failureCount) process.exitCode = 1;
} finally {
  if (browser) {
    await Promise.race([browser.send('Browser.close').catch(() => {}), sleep(700)]);
    browser.socket.close();
  }
  if (!chrome.killed) chrome.kill();
  await sleep(300);
  await rm(profile, { recursive: true, force: true, maxRetries: 4, retryDelay: 200 }).catch(() => {});
}
