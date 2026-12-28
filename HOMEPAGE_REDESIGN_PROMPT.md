# إعادة تصميم الصفحة الرئيسية لمستشفى النخبة هايكير

أريد منك تنفيذ إعادة تصميم كاملة للصفحة الرئيسية لموقع Hi-Care Elite Hospital — مستشفى النخبة هايكير.

تعامل مع هذه المهمة بصفتك فريقًا يجمع بين الخبرات التالية:

- Senior Creative Director
- Senior Healthcare UX Designer
- Senior UI Designer
- Senior Front-End Architect
- Conversion Optimization Specialist

أريد نتيجة احترافية قابلة للتنفيذ الفعلي، بمستوى المواقع المصممة خصيصًا بواسطة استوديوهات التصميم المتخصصة.

أنت مسؤول عن اتخاذ القرارات الإبداعية والتصميمية والتقنية.

لا تنتظر مني تصميمًا أو Wireframe أو Template. أعطيك حرية إبداعية كاملة داخل نطاق المهمة.

## 01 — Scope and explicit authorization

المطلوب إعادة تصميم وتنفيذ الصفحة الرئيسية بالكامل باللغتين العربية والإنجليزية.

أمنحك استثناءً كتابيًا صريحًا من قيود المرحلة 08 وبوابة G3 يسمح بالانتقال إلى التنفيذ الفعلي ضمن نطاق الصفحة الرئيسية فقط، بما يشمل مكوناتها وتصميم الهيدر والفوتر الخاصين بها.

هذا الاستثناء يسمح بإعادة النظر في التصميمات والمراجع البصرية السابقة للصفحة الرئيسية، بما فيها D-023.

لا تعتبر أي Template أو Screenshot أو Mockup قديم مرجعًا بصريًا ملزمًا لهذه التجربة.

احتفظ بمتطلبات العمل والوظائف والبيانات والهوية الأساسية.

لا تعد تصميم About أو أي صفحة داخلية أخرى. حافظ على استقرارها وعلى الاستثناء السابق D-024.

لا يمنح هذا الطلب موافقة على النشر أو الدمج أو اعتماد التصميم النهائي لباقي الموقع.

## 02 — Git safety and isolation

قبل أي تعديل، افحص حالة Git وملفات المشروع الفعلية واقرأ DESIGN_HANDOFF.md إن كان موجودًا.

انتبه إلى أن المشروع قد يكون على master بدون commits، مع وجود main وتعديلات محلية أحدث منه.

أنشئ baseline آمنًا وقابلًا للاسترجاع يمثل النسخة الحالية الفعلية، بما فيها التعديلات المحلية والأصول المطلوبة، بعد مراجعة الفروقات مع main.

أنشئ فرعًا منفصلًا باسم:

`codex/homepage-redesign-v2`

استخدم Worktree منفصلًا إن أمكن، مع الحفاظ على النسخة الأصلية كما هي.

أسمح بإنشاء baseline commit محلي عند الحاجة بعد مراجعة الملفات المحددة والتأكد من خلوها من الأسرار.

لا تستخدم git add . بشكل أعمى. لا تضف .env أو ملفات bundle أو بيانات حساسة. لا تستخدم reset --hard أو clean أو force checkout. لا تعمل push أو merge أو deploy. لا تغيّر إعدادات Git العامة.

تحقق أن النسخة الجديدة تحتوي على آخر تعديلات المشروع قبل بدء إعادة التصميم.

## 03 — Discovery

راجع المشروع الحالي قبل اتخاذ قرارات التصميم.

اقرأ الملفات ذات الصلة فقط، بما فيها:

- AGENTS.md
- README.md
- PROJECT_PROGRESS.md
- DECISIONS.md
- متطلبات المشروع والـ Business Requirements
- وثائق الهوية والمحتوى
- HomePage and SiteSettings CMS schemas
- Existing routes and user journeys
- Existing images, logo, fonts and design tokens
- Current homepage and shared layout

افهم المستشفى والجمهور المستهدف والخدمات المتاحة وأهداف الموقع التجارية واحتياجات المرضى.

قيّم التصميم الحالي نقديًا.

استخدم الموقع الحالي لفهم الوظائف والمحتوى والقيود. أعد التفكير في قرارات العرض والتكوين والترتيب بحرية.

## 04 — Creative Direction

ابتكر اتجاهًا بصريًا أصليًا ومميزًا تحت مفهوم:

Premium Contemporary Healthcare

The experience should feel:

- Trustworthy
- Human
- Sophisticated
- Calm
- Contemporary
- Accessible
- Highly professional
- Purposefully designed

أريد موقعًا له شخصية بصرية واضحة ومميزة للمستشفى.

حافظ على الشعار وألوان الهوية الأساسية المستمدة منه، خصوصًا درجات الأخضر والـ Teal، مع حرية تطوير لوحة ألوان متكاملة ومتوازنة حولها.

اهتم بشكل استثنائي بالتفاصيل التالية:

- Art direction
- Arabic and English typography
- Visual hierarchy
- Composition
- Grid and alignment
- Whitespace and vertical rhythm
- Image selection and cropping
- Contrast
- Responsive behavior
- Consistent visual language
- Interaction feedback
- Subtle and meaningful motion

اجعل كل Section له وظيفة واضحة وتكوين بصري يناسبها، مع الحفاظ على وحدة الهوية عبر الصفحة.

ابتكر عنصرًا بصريًا أو أسلوبًا مميزًا مستمدًا من هوية المستشفى يمكن تطويره لاحقًا في باقي الموقع.

## 05 — Avoid generic AI-generated design

تجنب الحلول التصميمية المستهلكة التالية:

- Generic medical website templates
- Repetitive three-column card grids
- Excessive rounded containers
- Excessive shadows
- Decorative gradients without purpose
- Floating decorative cards
- Generic medical crosses and heartbeat decorations
- Random background blobs
- Repeated icon-title-description patterns
- Repetitive centered section headings
- Predictable 50/50 split sections throughout the page
- SaaS dashboard aesthetics
- Unnecessary carousels
- Excessive animations
- Artificial visual complexity
- Generic marketing copy and unsupported claims

لا تعتمد على تغيير الألوان والـ border-radius والمسافات فقط لإظهار أن الموقع تم إعادة تصميمه.

أعد بناء التجربة البصرية من الأساس.

## 06 — Patient-first UX strategy

صمم الموقع حول احتياجات المريض والزائر الفعلية.

يجب أن يستطيع الزائر الوصول بسهولة إلى:

- Find a doctor
- Explore medical specialties
- Request an appointment
- Emergency information
- Hospital location and directions
- Verified contact channels

حدد بنفسك أفضل Information Architecture وأفضل ترتيب للأقسام بناءً على أهميتها.

راجع إمكانية تطوير تجربة البحث عن طبيب أو تخصص كجزء أساسي من الصفحة الرئيسية، باستخدام البيانات والوظائف الموجودة بالفعل.

اجعل الصفحة الأولى توضح بسرعة:

- من هي المستشفى
- كيف يمكنها مساعدة المريض
- ما الإجراء التالي المناسب للزائر

اجعل حجز الموعد واضحًا وسهل الوصول. ميّز طلب الموعد عن تأكيد الحجز الفعلي.

اجعل معلومات الطوارئ سهلة الوصول دون تشتيت.

استخدم اللغة العربية الطبيعية والواضحة والإنجليزية الاحترافية، واختصر النصوص التسويقية الزائدة.

يمكنك دمج الأقسام أو تغيير ترتيبها أو ابتكار طريقة عرض أفضل، بشرط الحفاظ على متطلبات العمل والوظائف الأساسية.

## 07 — Photography and visual assets

راجع جميع الصور المتاحة فعليًا قبل استخدامها.

قيّم كل صورة من حيث الجودة والواقعية والملاءمة والاتساق مع الهوية.

لا تفترض أن كل الصور المستخدمة حاليًا يجب الاحتفاظ بها.

لا تعرض صورًا تحمل شعارًا مختلفًا أو توحي بأنها صور حقيقية للمستشفى أو أطبائها دون تحقق.

يمكنك استخدام Image Generation لإنشاء أصول بصرية توضيحية عالية الجودة عند الحاجة، إذا كانت الأداة متاحة.

وجّه الصور بأسلوب تصوير احترافي متسق وإضاءة طبيعية ومعالجة لونية مدروسة، مع مراعاة طبيعة المجتمع المصري.

لا تستخدم صورًا مولدة على أنها توثيق حقيقي للمبنى أو غرف المستشفى أو الفريق الطبي.

وثّق الصور التي تحتاج إلى استبدال أو اعتماد قبل النشر.

لا تضع نصوص الواجهة داخل الصور. نفذ النصوص والعناصر التفاعلية باستخدام HTML وCSS.

## 08 — Content integrity and CMS

احتفظ بتكامل Payload CMS ومصادر البيانات الحالية.

لا تخترع:

- أطباء أو تخصصات
- أرقامًا أو إحصائيات
- شهادات واعتمادات
- سنوات خبرة
- آراء مرضى
- نتائج علاجية
- أرقام اتصال
- خدمات طبية غير مؤكدة
- مواعيد عمل أو جاهزية طوارئ غير معتمدة

راجع البيانات التجريبية الموجودة في Seed ولا تتعامل معها باعتبارها حقائق معتمدة.

انتبه إلى أن قاعدة البيانات المحلية قد تكون غير متصلة.

صمم واختبر الواجهة في الحالات التالية:

- Populated data
- Empty data
- Partial data
- Unavailable CMS

استخدم بيانات تجريبية معزولة في بيئة التطوير فقط لمعاينة التصميم عند الحاجة، دون تغيير بيانات الإنتاج أو تمريرها كبيانات حقيقية.

تجنب عرض أقسام فارغة ضخمة ورسائل أخطاء متكررة.

حافظ على وضوح حالة الخدمات غير المتاحة، خصوصًا الحجز والتواصل، ولا تعرض نجاحًا وهميًا.

## 09 — Technical implementation

احتفظ بالبنية التقنية الحالية للمشروع:

- Next.js App Router
- TypeScript
- Payload CMS
- Existing localization architecture
- Existing backend and database integrations

راجع وثائق إصدار Next.js المثبت محليًا وفق تعليمات المشروع.

لا تعيد بناء المشروع باستخدام Framework آخر. لا تعدل قاعدة البيانات أو CMS schemas دون ضرورة واضحة وموافقة منفصلة.

استخدم Server Components حيثما أمكن. قلل Client Components والـ JavaScript المرسل للمتصفح.

اعتمد على مكونات قابلة لإعادة الاستخدام عند وجود حاجة فعلية لها.

نظم التصميم باستخدام Design Tokens واضحة.

اعزل تغييرات التصميم الخاصة بالـ Homepage لمنع التأثير غير المقصود على الصفحات الداخلية.

لا تحذف temp-functional.css أو استيراده العام ضمن هذه التجربة.

حافظ على:

- Existing routes
- Booking functionality
- Contact functionality
- SEO metadata
- Semantic HTML
- CMS connectivity
- RTL and LTR support
- Keyboard accessibility
- Visible focus states
- Reduced motion preferences

استهدف WCAG 2.2 AA وأداء Core Web Vitals جيدًا.

لا تضف مكتبات كبيرة لمجرد تنفيذ تأثيرات بسيطة.

## 10 — Creative exploration and execution

قبل كتابة الواجهة، طوّر ثلاثة اتجاهات تصميمية مختلفة فعليًا من حيث التكوين والهوية وتجربة الاستخدام.

قارن بينها وفق:

- Brand distinctiveness
- Patient usability
- Trust
- Visual quality
- Conversion potential
- Mobile experience
- Performance
- Scalability

اختر أقوى اتجاه بنفسك ووضح سبب الاختيار باختصار.

لا تنتظر مني الاختيار بين الاتجاهات. لا تحتاج لتنفيذ الاتجاهات الثلاثة بالكامل.

نفذ الاتجاه المختار مباشرة على البرانش الجديد.

أريد منك إدارة عملية التصميم والتنفيذ والمراجعة داخل نفس المهمة حتى تصل إلى نتيجة متماسكة.

اتبع بروتوكول التفويض الموجود في AGENTS.md، مع احتفاظ الموديل الرئيسي بالقرارات الإبداعية والمعمارية والمراجعة النهائية.

## 11 — Visual QA and refinement

أمنح الموديل الرئيسي إذنًا صريحًا لهذه المهمة لاستخدام المتصفح الداخلي داخل Codex بنفسه لمعاينة الموقع ومراجعته.

لا تستخدم computer-use أو متصفحًا خارجيًا دون إذن منفصل.

شغّل المشروع وراجع النتيجة الفعلية بصريًا.

راجع الصفحة بالعربية والإنجليزية على الأقل عند العروض:

- 375px
- 430px
- 768px
- 1024px
- 1280px
- 1440px
- 1920px

راجع الصفحة بالكامل من الهيدر إلى الفوتر.

نفّذ دورة مراجعة وتحسين بعد أول تنفيذ، ثم أعد المعاينة.

راجع تحديدًا:

- First impression
- Typography and line wrapping
- Image cropping
- Visual balance
- Section transitions
- Spacing and alignment
- Navigation clarity
- CTA hierarchy
- Mobile usability
- RTL/LTR consistency
- Empty and error states
- Accessibility
- Broken links
- Horizontal overflow

إذا وجدت تصميمًا عامًا أو جزءًا يبدو كقالب جاهز، أعد التفكير فيه وحسّنه قبل التسليم.

تأكد من عدم حدوث Visual Regression في About بالعربية والإنجليزية.

لا تعتبر نجاح الـ Build دليلًا على جودة التصميم.

## 12 — Final delivery

شغّل اختبارات المشروع المناسبة:

- `pnpm typecheck`
- `pnpm lint`
- `pnpm test`
- `pnpm build`

عالج الأخطاء الناتجة عن التعديلات، وميّز أي مشاكل سابقة أو مشاكل في البيئة عن أخطاء التنفيذ الجديدة.

سلّمني في النهاية:

1. رابط المعاينة المحلية.
2. اسم البرانش ومسار نسخة العمل.
3. ملخص الاتجاه الإبداعي المختار.
4. أهم التحسينات البصرية وتحسينات تجربة المستخدم.
5. معاينات Desktop وMobile إن أمكن.
6. نتائج الاختبارات الفعلية.
7. الملفات التي تم تعديلها وgit diff --stat.
8. أي بيانات أو صور تحتاج اعتماد المستشفى قبل النشر.

اترك الصفحة الرئيسية مفتوحة في متصفح Codex الداخلي عند التسليم إن كان متاحًا.

لا تنشر الموقع ولا تدمج الفرع.

ابدأ الآن، واعمل باستقلالية حتى اكتمال التصميم والتنفيذ والمراجعة ضمن النطاق المحدد.

أريد نتيجة أستطيع تقييمها بصريًا واستخدامها فعليًا.
