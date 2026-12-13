# الخطة التقنية التنفيذية لنظام التصميم الموحد (Single-Page Site-Wide Design System Plan)

> **المشروع:** مستشفى النخبة هايكير (`Hi-Care Elite Hospital`)  
> **المرحلة:** المرحلة `08` (`08-Visual-Design.md`) — مواصفة تنفيذية لصفحة معاينة واحدة (`/ar/design-system` و`/en/design-system`) تضم الأساسيات الشاملة للموقع فقط (دون تضخم لوحات التحكم أو التجارة الإلكترونية)، معزولة عن المسارات العامة قبل بوابة **`G3`** تمهيدًا للتفعيل الشامل في المرحلة `09`.  
> **المكدس التقني:** `Next.js 16.5.1` · `React 19.3.1` · `Payload CMS 3.91.0` · `Tailwind CSS v4.3.5` (`@tailwindcss/postcss` في `postcss.config.mjs:3`) · `lucide-react ^1.90.0` · `clsx ^2.1.1` · `tailwind-merge ^3.7.3`.

---

## نظرة عامة على العزل المرحلي (Stage 08 Isolation Guarantee)

1. **الوضع الحالي:** يضبط الملف `src/app/(frontend)/[locale]/layout.tsx` وسم `<html lang={locale} dir={dir}>` عبر `getDirection(locale)`، ويستورد `src/app/(frontend)/temp-functional.css` في السطر `7`. لا يوجد ملف `globals.css` حتى الآن.
2. **قاعدة المرحلة 08:** يُمنع تعديل أو حذف `src/app/(frontend)/temp-functional.css` أو تعديل `src/app/(frontend)/[locale]/layout.tsx` أو المسارات العامة قبل اعتماد بوابة **`G3`**.
3. **آلية العزل:** تُحصر أنماط نظام التصميم (`src/styles/design-system.css`) ضمن مسار المعاينة `src/app/(frontend)/[locale]/design-system/page.tsx` فقط، مع تغليف الشجرة بصنف `.hc-ds-root` وربط `tajawal.variable` داخلها بحيث لا تتأثر صفحات الموقع العام الحالية.
4. **التفعيل في المرحلة 09:** بعد اعتماد `G3`، يكتفي الفريق بتبديل استيراد واحد في `src/app/(frontend)/[locale]/layout.tsx:7` ثم إزالة `temp-functional.css`.

---

## 1. المتغيرات والرموز الدلالية (`src/styles/tokens.css`, `src/styles/design-system.css`)

### 1.1 لوحة ألوان الشعار وتدرجاتها (`Brand & Semantic Shade Ramps`)

تُشتق الهوية من شعار `مستشفى النخبة هايكير` بنبرة **تيل مخضرّ (`green-shifted teal`)**، مع **حصر اللونين البنفسجي والبرتقالي داخل أصل الشعار فقط** وعدم إنشاء أي Token لهما في الواجهة. وإلى جانب الرموز الأساسية، يوفّر `tokens.css` تدرجات `50 → 900` (`Light → Dark`) لكل عائلة لونية:

| العائلة اللونية (`Scale`) | اللون المرجعي (`Anchor Hex`) | التدرج المعتمد (`50 → 900`, Light → Dark) | الاستخدام المعتمد |
| --- | --- | --- | --- |
| **Primary (Green-Teal)** | `#005248` (`600`), `#003D36` (`800`) | `#EEF7F5` · `#DDF1EE` · `#B3DFD9` · `#7AC7BE` · `#39A69A` · `#0F7E72` · `#005248` · `#00463E` · `#003D36` · `#002924` | الأزرار الأساسية، الهيدر/الفوتر الداكن، وحالات التركيز والتحديد |
| **Secondary (Vibrant Teal)** | `#00A59B` (`500`) | `#EDFAF9` · `#D1F3F0` · `#9FE5DF` · `#63D1C8` · `#28BBB0` · `#00A59B` · `#00877E` · `#006B64` · `#00524D` · `#003835` | الأزرار الثانوية، الأيقونات التفاعلية، الروابط النشطة، وحدود التحويم |
| **Neutral (Teal-Tinted Slate)** | `#243331` (`800`), `#5E726F` (`500`), `#D7E7E4` (`200`) | `#F9FCFB` · `#F2F7F6` · `#D7E7E4` · `#B9CECA` · `#8DA5A1` · `#5E726F` · `#455855` · `#314240` · `#243331` · `#141F1E` | خلفيات الصفحة (`#F9FCFB`)، الحدود (`#D7E7E4`)، العناوين والنصوص |
| **Success (Medical Leaf/Green)** | `#7AC143` (لمسة دقيقة), `#1B7A43` (`600`) | `#F1FAEA` · `#DDF3CB` · `#BBE59A` · `#95D466` · `#7AC143` · `#4A9E32` · `#1B7A43` · `#156135` · `#104B29` · `#09301A` | شارات النجاح، تأكيد المواعيد، وحالة التوفر (`#7AC143` للتمييز الدقيق فقط) |
| **Warning (Clinical Amber)** | `#B76E00` (`600`) | `#FEF8EC` · `#FDECC8` · `#FBD78D` · `#F5BC4D` · `#E59A1A` · `#C97E04` · `#B76E00` · `#8A5300` · `#6B3F00` · `#4A2B00` | تنبيهات الملاحظات الطبية، الإشعارات المؤقتة، والحالات المعلّقة |
| **Danger / Emergency** | `#D92332` (`600`) | `#FDECEE` · `#FAD4D8` · `#F4A9B0` · `#EC7682` · `#E24756` · `#D92332` · `#B81B28` · `#941520` · `#731019` · `#4F0A11` | **للطوارئ وأخطاء النماذج الحرجة فقط** (يُمنع استخدامه لأغراض تسويقية) |

> **الرموز الدلالية الأساسية (Semantic Aliases):** `--hc-color-bg-page: #F9FCFB` · `--hc-color-surface: #FFFFFF` · `--hc-color-teal-pale: #EEF7F5` · `--hc-color-teal-light: #DDF1EE` · `--hc-color-text-heading: #004A42` · `--hc-color-text-body: #243331` · `--hc-color-text-muted: #5E726F` · `--hc-color-border: #D7E7E4` · `--hc-color-emergency: #D92332`.

### 1.2 الطباعة، الحاويات، الزوايا، الظلال، وطبقات التكديس

| الفئة | الرموز (`Tokens`) | القيم المعتمدة |
| --- | --- | --- |
| **الخط (`Font`)** | `--font-sans` | `var(--font-tajawal), system-ui, -apple-system, sans-serif` (`400`, `500`, `700`, `800`) |
| **سُلّم الخط (`Type Scale`)** | `H1`–`H4`, `Body`, `Muted`, `Eyebrow` | `H1`: `clamp(1.75rem, 2.5vw + 1rem, 3rem)` · `H2`: `clamp(1.5rem, 1.4vw + 1rem, 2.25rem)` · `H3`: `1.25rem` (`20px`) · `H4`: `1.125rem` (`18px`) · `Body`: `1rem` (`16px`) · `Muted`: `0.875rem` (`14px`) · `Eyebrow`: `0.75rem–0.8125rem` (`12–13px`, `font-bold`) |
| **عرض الحاويات (`Containers`)** | `--hc-container-fluid`, `--hc-container-max` (`default`), `--hc-container-xl`, `md`, `sm` | `fluid`: `100%` · `default`: `1536px` · `xl`: `1280px` · `md`: `960px` · `sm`: `680px` |
| **أنصاف الأقطار (`Radius`)** | `--radius-sm`, `--radius-md`, `--radius-lg`, `--radius-xl`, `--radius-pill` | `0.5rem` (`8px`) · `0.75rem` (`12px`) · `1rem` (`16px`) · `1.5rem` (`24px`) · `9999px` |
| **الظلال (`Shadows`)** | `--shadow-card`, `--shadow-elevated`, `--shadow-focus` | `card`: `0 4px 20px -2px rgb(0 82 72 / 0.06)` · `elevated`: `0 16px 40px -8px rgb(0 61 54 / 0.14)` · `focus`: `0 0 0 3px rgb(0 165 155 / 0.35)` |
| **التكديس (`Z-Index`)** | `--z-base`, `--z-sticky`, `--z-toast`, `--z-modal` | `0` · `30` (شريط القفز السريع/الترويسة) · `50` (Toasts/Overlays) · `60` (Modals) |

### 1.3 عزل CSS والوصول (`src/styles/design-system.css`)

- يبدأ الملف بـ `@import "tailwindcss";` ثم `@import "./tokens.css";` مع `@source` لمساري `src/components/ui` و`src/app/(frontend)/[locale]/design-system`.
- يغلف قاعدة `.hc-ds-root` (`font-family: var(--font-sans)`, `background-color: var(--hc-color-bg-page)`, `color: var(--hc-color-text-body)`, `overflow-x: clip`) لعزل المرحلة 08.
- يضيف داخل `@layer base` حلقة `focus-visible` (`2px solid var(--hc-color-secondary)`, `outline-offset: 2px`) وتعطيل الحركات/التلألؤ عند `prefers-reduced-motion: reduce`.

---

## 2. الخطوط، الأدوات، وقواعد الاتجاه (`RTL / LTR`)

- **`src/lib/fonts.ts`:** تحميل `Tajawal` من `next/font/google` (`subsets: ["arabic", "latin"]`, `weight: ["400", "500", "700", "800"]`, `variable: "--font-tajawal"`, `display: "swap"`).
- **`src/lib/cn.ts`:** دمج الأصناف عبر `twMerge(clsx(inputs))`.
- **الخصائص المنطقية الإلزامية (`RTL / LTR`):**
  - القراءة من `getDirection(locale)` في `src/lib/i18n.ts:9`.
  - يُمنع استخدام `ml-*`, `mr-*`, `pl-*`, `pr-*`, `left-*`, `right-*`, `text-left`, `text-right`, `rounded-l-*`, `border-l-*`.
  - يُستعاض عنها بـ `ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `rounded-s-*`, `border-s-*`.
  - تُعكس الأسهم الاتجاهية (`ArrowRight`, `ChevronRight`, `ChevronLeft`) بـ `rtl:rotate-180`.

---

## 3. بنية الصفحة الواحدة: `/[locale]/design-system` (12 قسمًا)

مسار المعاينة `src/app/(frontend)/[locale]/design-system/page.tsx` صفحة واحدة متكاملة تحتوي على:
- **`noindex`:** تصدير `generateMetadata` مع `robots: { index: false, follow: false }`.
- **شريط علوي لاصق (`Sticky Quick-Jump Bar`, `z-30`):** يجمع عنوان النظام، **مبدّل اللغة (`AR / EN`)** عبر `getAlternateLocale(locale)`، وروابط قفز سريع أفقية (`#colors` إلى `#cards-media`) للانتقال المباشر بين الأقسام الـ 12.
- **عزل كامل:** كل قسم مبني مباشرة من المكونات الحقيقية في `src/components/ui/` (مع جزيرة تفاعلية خفيفة لنسخ الألوان وتشغيل التوست فقط).

| # | معرف القسم (`Anchor`) | المحتوى التفصيلي في الصفحة الواحدة | المكون/الأداة المستخدمة |
| --- | --- | --- | --- |
| **1** | `#colors` **الألوان (`Colors`)** | عرض تدرجات `Light → Dark` لكل العائلات الست (`Primary` التيل المخضر، `Secondary`، `Neutral`، `Success`، `Warning`، `Danger/Emergency`) مع ميزة **النقر لنسخ (`Click-to-Copy`)** كود Hex أو اسم الـ Token وإشعار نسخ فوري. | `ds-colors` tokens + `ColorSwatchGrid` |
| **2** | `#typography-logo` **الطباعة والشعار (`Typography & Brand Logo`)** | عينات `Tajawal` (`H1`–`H4`, `Body`, `Muted`, `Eyebrow`) بالأوزان الأربعة + عرض `BrandLogo` بنسخة `color` على خلفية فاتحة (`#FFFFFF`/`#F9FCFB`) ونسخة `white` على سطح داكن (`#003D36`) بأحجام `sm / md / lg`. | `BrandLogo` + Typography tokens |
| **3** | `#containers` **الحاويات (`Containers`)** | أشرطة عرض بصرية توضّح الفروق الفعلية بين المقاسات الخمسة: `fluid` (`100%`)، `default` (`1536px`)، `xl` (`1280px`)، `md` (`960px`)، و`sm` (`680px`) مع إظهار الحشو الأفقي المتجاوب. | `Container` |
| **4** | `#buttons` **الأزرار (`Buttons`)** | مصفوفة كاملة: `Solid` (عادي)، `Soft` (باهت/خفيف)، `Outline` (محيطي)، وحالة `Disabled` عبر النغمات (`primary`, `secondary`, `neutral`, `danger` للطوارئ فقط)؛ المقاسات `xs / sm / md / lg / full`؛ أزرار الأيقونات فقط (`iconOnly`)؛ وأزرار مع أيقونة سابقة أو لاحقة (`leadingIcon` / `trailingIcon`). | `Button` |
| **5** | `#badges` **الشارات (`Badges`)** | شبكة شارات تغطي الأنماط الثلاثة: `Solid`، `Soft` (Faded)، و`Outline` عبر الدلالات الست: `Primary`، `Secondary`، `Success`، `Danger`، `Warning`، و`Neutral` بمقاسي `sm / md`. | `Badge` |
| **6** | `#forms` **النماذج (`Forms`)** | حقول الإدخال بمقاسات `sm / md / lg`؛ الحالات (`Normal`, `Disabled`, `Error` مع `role="alert"`)؛ الشكل الدائري (`rounded="pill"`)؛ حقول بأيقونة بادئة ولاحقة (`leadingIcon` / `trailingIcon`)؛ قائمة `Select`؛ حقل التاريخ `Date`؛ وحقل `Textarea` — جميعها متوافقة مع `RTL/LTR`. | `FieldWrapper`, `Input`, `Select`, `Textarea` |
| **7** | `#icons` **الأيقونات (`Icons`)** | سُلّم أحجام `lucide-react` من `xs` (`12px`) إلى `2xl` (`40px`) + شبكة الأيقونات الطبية الأساسية للمستشفى (مثل السماعة، التقويم، الهاتف، الطوارئ، القلب، الموقع، البحث، الطبيب) مع أمثلة `IconBox` ومنع الإيموجي. | `lucide-react` + `IconBox` |
| **8** | `#tabs-accordion` **التبويبات والأكورديون (`Tabs & Accordion`)** | 3 أنماط تبويب: `Underline`، `Pill Filled`، و`Pill Outline` مع دعم لوحة المفاتيح و`RTL`؛ بالإضافة إلى `Accordion` قابل للطي والفتح مهيّأ لإعادة الاستخدام في الأسئلة الشائعة (`FAQs`). | `Tabs`, `Accordion` |
| **9** | `#carousel` **الشرائح الدوارة (`Carousel / Slider`)** | منزلق أفقي قابل لإعادة الاستخدام (`RTL-safe`) مع مثالين: **عرض ثلاثي (`3-up`)** و**عرض رباعي (`4-up`)**، أزرار دائرية للسابق/التالي (`44×44px`) ونقاط تنقل، **دون تشغيل تلقائي (`No Auto-Play`)** — مهيّأ لمنزلق الأطباء. | `Carousel` |
| **10** | `#loaders-skeletons` **المؤشرات والهياكل (`Loaders & Shimmer Skeletons`)** | مؤشر دوران `Spinner` بأحجام `xs / sm / md / lg / xl` + هياكل تحميل متلألئة (`Skeleton`, `SkeletonText`, `SkeletonCard`) لبطاقات الأطباء والخدمات مع احترام `prefers-reduced-motion`. | `Spinner`, `Skeleton` |
| **11** | `#toasts-alerts` **التنبيهات والتوست (`Toast Notifications & Inline Alerts`)** | أزرار تفاعلية لتجربة إطلاق إشعارات `Toast` متوافقة مع `RTL` لحالات `Danger` و`Success` و`Info` + عرض شرائط `AlertNotice` الثابتة بحد `border-s-4`. | `Toast` (`ToastProvider`), `AlertNotice` |
| **12** | `#cards-media` **البطاقات والوسائط (`Cards & MediaFrame`)** | متغيرات `Card` الأساسية (`white`, `pale`, `elevated`, `interactive`) + عرض `MediaFrame` بنسب الأبعاد (`16/9`, `4/3`, `3/2`, `1/1`, `4/5`) وحالة العنصر البديل المسمّى (`Labeled Placeholder`) عند غياب الصورة. | `Card`, `MediaFrame` |

---

## 4. مخزون المكونات وخريطة الملفات (`src/components/ui/` & Showcase)

تُبنى مكونات الواجهة في `src/components/ui/` وتُصدَّر عبر `src/components/ui/index.ts`:

| الملف | النوع | الخصائص الأساسية (`Props / Variants`) | القسم المرتبط |
| --- | --- | --- | --- |
| `src/components/ui/BrandLogo.tsx` | Server | `variant: "color" \| "white"`, `size: "sm" \| "md" \| "lg"`, `locale`, `href`, `priority` | 2 |
| `src/components/ui/Container.tsx` | Server | `size: "fluid" \| "default" \| "xl" \| "md" \| "sm"`, `as` | 3 |
| `src/components/ui/Section.tsx` | Server | `surface: "page" \| "white" \| "pale" \| "dark"`, `spacing: "sm" \| "md" \| "lg"` | هيكلة الأقسام |
| `src/components/ui/SectionHeader.tsx` | Server | `eyebrow`, `title`, `description`, `align: "start" \| "center"`, `action`, `headingLevel` | ترويسة الأقسام |
| `src/components/ui/Button.tsx` | Server | `variant: "solid" \| "soft" \| "outline" \| "ghost"`, `tone: "primary" \| "secondary" \| "neutral" \| "danger"`, `size: "xs" \| "sm" \| "md" \| "lg" \| "full"`, `iconOnly`, `leadingIcon`, `trailingIcon`, `href`, `disabled` | 4 |
| `src/components/ui/Badge.tsx` | Server | `variant: "solid" \| "soft" \| "outline"`, `tone: "primary" \| "secondary" \| "success" \| "danger" \| "warning" \| "neutral"`, `size: "sm" \| "md"`, `icon` | 5 |
| `src/components/ui/FieldWrapper.tsx` | Server | `id`, `label`, `required`, `hint`, `error` | 6 |
| `src/components/ui/Input.tsx` | Server | `size: "sm" \| "md" \| "lg"`, `rounded: "default" \| "pill"`, `hasError`, `disabled`, `leadingIcon`, `trailingIcon` (يدعم `type="date"`) | 6 |
| `src/components/ui/Select.tsx` | Server | `size: "sm" \| "md" \| "lg"`, `hasError`, `disabled`, `options`, `placeholder` | 6 |
| `src/components/ui/Textarea.tsx` | Server | `hasError`, `disabled`, `rows` | 6 |
| `src/components/ui/IconBox.tsx` | Server | `icon`, `tone: "light" \| "primary" \| "secondary" \| "pale"`, `size: "sm" \| "md" \| "lg"`, `shape: "rounded" \| "circle"` | 7 |
| `src/components/ui/Tabs.tsx` | **Client** | `variant: "underline" \| "pill-filled" \| "pill-outline"`, `items`, `defaultValue` | 8 |
| `src/components/ui/Accordion.tsx` | **Client** | `items`, `allowMultiple`, `defaultOpenIds` | 8 |
| `src/components/ui/Carousel.tsx` | **Client** | `columns: 3 \| 4`, `items`, `prevLabel`, `nextLabel`, `dotsLabel`, **بدون auto-play** | 9 |
| `src/components/ui/Spinner.tsx` | Server | `size: "xs" \| "sm" \| "md" \| "lg" \| "xl"`, `tone`, `label` | 10 |
| `src/components/ui/Skeleton.tsx` | Server | `Skeleton`, `SkeletonText`, `SkeletonCard` (مع `prefers-reduced-motion`) | 10 |
| `src/components/ui/AlertNotice.tsx` | Server | `tone: "info" \| "success" \| "warning" \| "danger"`, `title`, `icon`, `action` | 11 |
| `src/components/ui/Toast.tsx` | **Client** | `ToastProvider`, `useToast`, `tone: "success" \| "danger" \| "info" \| "warning"`, إغلاق تلقائي + زر إغلاق | 11 |
| `src/components/ui/Card.tsx` | Server | `variant: "white" \| "pale" \| "elevated" \| "interactive"`, `padding: "none" \| "sm" \| "md" \| "lg"`, `href` | 12 |
| `src/components/ui/MediaFrame.tsx` | Server | `src`, `alt`, `ratio: "16/9" \| "4/3" \| "3/2" \| "1/1" \| "4/5"`, `radius`, `placeholderLabel`, `priority`, `sizes` | 12 |

### ملفات التأسيس والمعاينة المرافقة

| المسار | الدور |
| --- | --- |
| `src/styles/tokens.css` | تدرجات الألوان (`50–900`)، الطباعة، الحاويات، الظلال، وكتلة `@theme` |
| `src/styles/design-system.css` | طبقة الأساس والتلألؤ (`shimmer`) المعزولة تحت `.hc-ds-root` |
| `src/lib/fonts.ts` & `src/lib/cn.ts` | تحميل `Tajawal` ودالة `cn` |
| `public/brand/logo-color.png` & `public/brand/logo-white.png` | أصول الشعار الرسمية المعتمدة |
| `src/app/(frontend)/[locale]/design-system/page.tsx` | صفحة المعاينة الواحدة ذات الـ 12 قسمًا (`noindex` + مبدّل `AR/EN` + شريط القفز السريع) |
| `src/app/(frontend)/[locale]/design-system/_components/*` | جزر العرض التفاعلية الخاصة بالمعاينة فقط (نسخ الألوان، أزرار إطلاق التوست، شريط القفز السريع) |

---

## 5. قائمة التحقق في المرحلة 08 وخطة التبديل في المرحلة 09

### 5.1 قائمة التحقق (قبل بوابة `G3`)

- [ ] **العزل الكامل:** التأكد عبر `git diff` من بقاء `src/app/(frontend)/temp-functional.css` و`src/app/(frontend)/[locale]/layout.tsx` دون تعديل، وسلامة الصفحات العامة.
- [ ] **نجاح الأنواع والبناء:** نجاح `pnpm typecheck` (إن وُجد) و`pnpm build` مع تضمين `/[locale]/design-system` ووسم `noindex`.
- [ ] **الاكتمال الوظيفي للأقسام الـ 12:**
  - [ ] عمل **النقر لنسخ** الرموز في القسم 1 (`Colors`)، وظهور `BrandLogo` بوضوح على الخلفية الفاتحة والداكنة (`#003D36`) في القسم 2.
  - [ ] مطابقة عروض `Container` (`fluid`, `1536px`, `xl: 1280px`, `md: 960px`, `sm: 680px`) وجميع متغيرات/مقاسات `Button` و`Badge` دون أي زوائد لوحات تحكم أو متاجر.
  - [ ] تحقق حقول `Forms` (بما فيها `Date`, `Select`, `Textarea`, والأيقونات) والتبويبات (`Underline` / `Pill`) و`Accordion` و`Carousel` (`3-up` & `4-up` بدون `auto-play`) وتفاعل أزرار `Toast` (`Danger / Success / Info`) في `RTL` و`LTR`.
  - [ ] ظهور `Spinner` (`xs→xl`) و`Skeleton` و`AlertNotice` و`Card` (`white / pale / elevated / interactive`) وحالة `MediaFrame` البديلة المسمّاة.
- [ ] **الفحص البصري (`Visual QA`):** فحص `/ar/design-system` و`/en/design-system` عند **`1440px`** و**`1024px`** و**`390px`** مع:
  - تحميل `Tajawal` (`400/500/700/800`)، و**`0px` تمرير أفقي**، ومقاس لمس `>= 44×44px` لعناصر التحكم الرئيسية.
  - بقاء البنفسجي والبرتقالي داخل `BrandLogo` فقط، وحصر `#D92332` في حالات الطوارئ والخطر.

### 5.2 التبديل النظيف في المرحلة 09 (بعد اعتماد `G3`)

1. نقل القواعد الأساسية من `.hc-ds-root` إلى `:root` / `body` في `src/styles/design-system.css` (أو عبر `src/app/(frontend)/globals.css`).
2. إضافة `tajawal.variable` إلى `<html>` في `src/app/(frontend)/[locale]/layout.tsx`.
3. **التبديل أحادي السطر:** استبدال `import "../temp-functional.css";` في `src/app/(frontend)/[locale]/layout.tsx:7` باستيراد نظام التصميم، ثم حذف `temp-functional.css`.
