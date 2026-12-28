# مستشفى النخبة هايكير | جلسة التصميم 13 ديسمبر 2026

وليد عايز نشتغل مع بعض على تنفيذ تصميم مستشفى النخبة هايكير. ابدأ من D:\2027\new-hi-care-hospital فقط.  المراحل 00–07 مكتملة وG2 معتمدة، استكمل 08 حسب DECISIONS.md وPROJECT_PROGRESS.md و08-Visual-Design.md. راجع المعاينة الموجودة /ar/design-system و/en/design-system وdesign/design-system-plan.md وdesign/homepage-implementation-plan.md وsrc/components/sections وsrc/styles وresources/hi-care-home-images-complete. اعرض معاينة الهيدر والهيرو أولاً للمراجعة مع وليد بالعربي المصري باختصار. لا تفترض اعتماد G3 قبل تعديل الواجهة العامة في 09، ولا تنشر. Next 16.5.1 وPayload وPostgreSQL وTailwind 4. Git الشخصي waleedo0o7/Al-Nokhba-Hicare main 85bb04e مرفوع لكن HEAD محليا master بلا commits بسبب صلاحيات .git. لا تستخدم حساب العمل أو تضف bundle أو أسرار.

## البداية العملية

1. السجل أقدم من بعض الكود. الصفحة الفعلية في `src/app/(frontend)/[locale]/page.tsx` تستدعي أقسام التصميم بالفعل. افحص العرض الحالي قبل أي إعادة بناء. راجع `SiteHeader` و`SiteHeaderClient` و`HeroSection` و`SiteFooter` ومكونات `src/components/ui`. قارن ما يظهر فعلياً بخطة الرئيسية، وتأكد من CSS المستورد وعزل المعاينة. اقرأ دليل Next المثبت المتعلق بالتغيير قبل كتابة الكود.
2. شغّل المعاينة المحلية بعد التحقق من الخدمات المتاحة. اعرض لوليد الهيدر والهيرو بالعربي على سطح المكتب والموبايل وراجع الإنجليزية وRTL/LTR. اعرض الفرق المرئي والقرار المطلوب باختصار. حافظ على الحجز والبحث وبيانات Payload وSEO وإمكانية الوصول. لا تستبدل البيانات الحية بنصوص مخترعة.
3. الشعار في `public/brand/logo-color.png` والصور في `public/images/home` ومنها `hero-banner-bg.png` و`hero-doctor-hospital.webp`. افحص الصورة المستخدمة فعلاً. الهوية تركواز مائل للأخضر، البنفسجي والبرتقالي داخل الشعار فقط. التذييل الكبير متعدد الأعمدة حسب المرجع الثاني في الخطة. لم يتم التحقق من وجود صور المراجع الأصلية الثلاثة بأسمائها. لا تدّعِ المطابقة دون رؤيتها.
4. ترتيب الأقسام في الكود هو الهيرو، الإجراءات السريعة، نبذة، لماذا نحن، الأقسام، الأطباء، الخدمات، المقالات، الحجز والموقع. بعد اعتماد الصور ونطاق G3 راجع 09-UI-Implementation.md وأزل temp-functional.css واستيراده ضمن 09. اختبر اللغتين والحجز والبحث وراجع typecheck وlint وtest وbuild. نجاح 137/137 في 07 تاريخي فقط.

## Git

تم التحقق من تطابق ملفات العمل مع main بفهرس مؤقت قبل إضافة هذا الملف. افحص الحالة من جديد. إذا بقي master بلا commits والفهرس فارغاً وmain يشير إلى commit المذكور، يمكن من PowerShell بصلاحيات المستخدم داخل المشروع تشغيل `git symbolic-ref HEAD refs/heads/main` ثم عند نجاحه `git read-tree main` ثم `git status -sb`. لا تستخدم reset --hard أو clean. المستودع عام. لا ترفع .env أو hicare-main.bundle أو هذا الملف تلقائياً. لا تغيّر إعدادات Git العامة أو حساب waleedtheaccounter.
