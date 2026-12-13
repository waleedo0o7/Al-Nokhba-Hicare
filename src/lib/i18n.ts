export const LOCALES = ["ar", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export function isValidLocale(value: string): value is Locale {
  return value === "ar" || value === "en";
}

export function getDirection(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function getAlternateLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

export interface Dictionary {
  site: {
    defaultHospitalName: string;
    skipToContent: string;
    alternateLanguageLabel: string;
    copyright: string;
  };
  nav: {
    mainLabel: string;
    footerLabel: string;
    home: string;
    about: string;
    departments: string;
    doctors: string;
    services: string;
    booking: string;
    emergency: string;
    articles: string;
    faq: string;
    contact: string;
    privacy: string;
  };
  breadcrumbs: {
    label: string;
    home: string;
  };
  states: {
    emptyList: string;
    sourceUnavailableTitle: string;
    sourceUnavailableBody: string;
    arabicFallbackNotice: string;
    translationUnavailableNotice: string;
    unverifiedChannelTitle: string;
    unverifiedChannelBody: string;
    notFoundTitle: string;
    notFoundBody: string;
    backHome: string;
    privacyUnapprovedNotice: string;
  };
  home: {
    title: string;
    description: string;
    heroDefaultTitle: string;
    heroDefaultSubtitle: string;
    heroDefaultCta: string;
    emergencyHeading: string;
    emergencyLinkLabel: string;
    featuredDepartmentsHeading: string;
    featuredDoctorsHeading: string;
    featuredServicesHeading: string;
    aboutHeading: string;
    viewAllDepartments: string;
    viewAllDoctors: string;
    viewAllServices: string;
    contactEntryHeading: string;
    contactEntryBody: string;
    contactCta: string;
    bookingCta: string;
  };
  about: {
    title: string;
    description: string;
    summaryHeading: string;
    detailsHeading: string;
    missionHeading: string;
    visionHeading: string;
    valuesHeading: string;
  };
  departments: {
    title: string;
    description: string;
    viewDetails: string;
    relatedDoctorsHeading: string;
    relatedServicesHeading: string;
    noRelatedDoctors: string;
    noRelatedServices: string;
    bookingSlotHeading: string;
    bookingSlotBody: string;
    bookingSlotCta: string;
    whatsappAvailable: string;
    whatsappUnavailable: string;
  };
  doctors: {
    title: string;
    description: string;
    searchSlotHeading: string;
    searchSlotLabel: string;
    searchSlotPlaceholder: string;
    searchSlotNote: string;
    viewProfile: string;
    specialtyLabel: string;
    titleLabel: string;
    departmentsLabel: string;
    branchesLabel: string;
    qualificationsLabel: string;
    scheduleLabel: string;
    scheduleDisclaimer: string;
    bioHeading: string;
    acceptingBookings: string;
    notAcceptingBookings: string;
    bookingSlotHeading: string;
    bookingSlotBody: string;
    bookingSlotCta: string;
  };
  services: {
    title: string;
    description: string;
    departmentLabel: string;
  };
  emergency: {
    title: string;
    description: string;
    hotlineHeading: string;
    hoursHeading: string;
    defaultHours: string;
    addressHeading: string;
    mapLinkLabel: string;
    instructionsHeading: string;
    branchesHeading: string;
    channelSlotHeading: string;
    channelSlotBody: string;
  };
  articles: {
    title: string;
    description: string;
    publishedAtLabel: string;
    categoryLabel: string;
    authorLabel: string;
    departmentLabel: string;
    readMore: string;
    categories: Record<"health-tips" | "hospital-news" | "medical-guide", string>;
  };
  faq: {
    title: string;
    description: string;
    medicallyReviewed: string;
    reviewPending: string;
    categories: Record<
      "general" | "appointments" | "emergency" | "departments",
      string
    >;
  };
  contact: {
    title: string;
    description: string;
    mainChannelsHeading: string;
    phoneLabel: string;
    whatsappAppointmentsLabel: string;
    whatsappInquiriesLabel: string;
    emailLabel: string;
    addressLabel: string;
    hoursLabel: string;
    branchesHeading: string;
    primaryBranchLabel: string;
    mapLinkLabel: string;
    inquirySlotHeading: string;
    inquirySlotBody: string;
    inquirySlotCta: string;
  };
  privacy: {
    title: string;
    description: string;
    updatedAtLabel: string;
    termsHeading: string;
  };
  search: {
    heading: string;
    queryLabel: string;
    departmentsPlaceholder: string;
    doctorsPlaceholder: string;
    servicesPlaceholder: string;
    articlesPlaceholder: string;
    departmentFilterLabel: string;
    specialtyFilterLabel: string;
    branchFilterLabel: string;
    allDepartments: string;
    allSpecialties: string;
    allBranches: string;
    submitLabel: string;
    clearFilters: string;
    resultsSummaryPrefix: string;
    noResultsTitle: string;
    noResultsBody: string;
  };
  booking: {
    title: string;
    description: string;
    pageHeading: string;
    whatsappSectionHeading: string;
    whatsappSectionIntro: string;
    formSectionHeading: string;
    formSectionIntro: string;
    requestTypeLabel: string;
    appointmentType: string;
    inquiryType: string;
    departmentLabel: string;
    selectDepartment: string;
    lockedDepartmentNote: string;
    doctorLabel: string;
    selectDoctor: string;
    optionalDoctor: string;
    lockedDoctorNote: string;
    doctorNotAcceptingNotice: string;
    noEligibleDoctorsNotice: string;
    branchLabel: string;
    optionalBranch: string;
    preferredPeriodLabel: string;
    selectPreferredPeriod: string;
    periods: Record<"morning" | "evening" | "any", string>;
    preferredDateLabel: string;
    preferredDateHint: string;
    timezoneNote: string;
    confirmationDisclaimer: string;
    whatsappOpensNotice: string;
    whatsappPreviewLabel: string;
    whatsappActionLabel: string;
    whatsappDisabledNotice: string;
    whatsappInquiryActionLabel: string;
    emergencyCallActionLabel: string;
    emergencyWhatsappActionLabel: string;
    patientNameLabel: string;
    phoneLabel: string;
    phonePlaceholder: string;
    emailLabel: string;
    submitFormLabel: string;
    submittingLabel: string;
    formSuccessTitle: string;
    formSuccessMessage: string;
    formSourceUnavailableTitle: string;
    formSourceUnavailableMessage: string;
    formValidationSummary: string;
    validation: {
      patientNameRequired: string;
      patientNameTooShort: string;
      patientNameInvalid: string;
      phoneRequired: string;
      phoneInvalid: string;
      emailInvalid: string;
      requestTypeInvalid: string;
      preferredPeriodRequired: string;
      preferredPeriodInvalid: string;
      preferredDateInvalid: string;
      departmentRequired: string;
      departmentIneligible: string;
      doctorRequired: string;
      branchIneligible: string;
      unverifiedChannel: string;
      invalidPhoneChannel: string;
      doctorIneligible: string;
      departmentWhatsappDisabled: string;
    };
  };
}

const dictionaries: Record<Locale, Dictionary> = {
  ar: {
    site: {
      defaultHospitalName: "مستشفى النخبة هايكير",
      skipToContent: "تخطي إلى المحتوى الرئيسي",
      alternateLanguageLabel: "English",
      copyright: "جميع الحقوق محفوظة — مستشفى النخبة هايكير",
    },
    nav: {
      mainLabel: "التنقل الرئيسي",
      footerLabel: "روابط التذييل",
      home: "الرئيسية",
      about: "عن المستشفى",
      departments: "الأقسام",
      doctors: "الأطباء",
      services: "الخدمات",
      booking: "طلب موعد",
      emergency: "الطوارئ",
      articles: "المقالات",
      faq: "الأسئلة الشائعة",
      contact: "التواصل والفروع",
      privacy: "سياسة الخصوصية",
    },
    breadcrumbs: {
      label: "مسار التنقل",
      home: "الرئيسية",
    },
    states: {
      emptyList: "لا يوجد محتوى منشور متاح حالياً في هذا القسم.",
      sourceUnavailableTitle: "مصدر البيانات غير متاح مؤقتاً",
      sourceUnavailableBody:
        "تعذر الاتصال بقاعدة البيانات حالياً. يرجى المحاولة مرة أخرى بعد قليل أو استخدام صفحات التواصل المعتمدة.",
      arabicFallbackNotice: "الترجمة الإنجليزية غير متاحة حاليًا. يُعرض المحتوى بالعربية.",
      translationUnavailableNotice: "الترجمة المطلوبة غير متاحة حاليًا.",
      unverifiedChannelTitle: "قناة تواصل قيد التوثيق",
      unverifiedChannelBody:
        "لم يتم توثيق أرقام التواصل الرسمية بعد من إدارة المستشفى؛ لذلك تم تعطيل الروابط المباشرة حتى إتمام التوثيق.",
      notFoundTitle: "الصفحة غير موجودة (404)",
      notFoundBody:
        "لم نتمكن من العثور على الصفحة المطلوبة أو أنها غير منشورة حالياً.",
      backHome: "العودة إلى الصفحة الرئيسية",
      privacyUnapprovedNotice:
        "تنبيه: هذه المسودة التعريفية للخصوصية بانتظار الاعتماد القانوني النهائي من إدارة المستشفى.",
    },
    home: {
      title: "الرئيسية | مستشفى النخبة هايكير",
      description:
        "مستشفى النخبة هايكير — رعاية طبية تخصصية وخدمات طوارئ على مدار الساعة.",
      heroDefaultTitle: "مستشفى النخبة هايكير",
      heroDefaultSubtitle:
        "رعاية طبية متكاملة بأعلى معايير الجودة والسلامة عبر أقسام تخصصية وفريق طبي مؤهل.",
      heroDefaultCta: "تصفح الأقسام الطبية",
      emergencyHeading: "خدمات الطوارئ على مدار الساعة",
      emergencyLinkLabel: "الانتقال إلى صفحة الطوارئ",
      featuredDepartmentsHeading: "الأقسام الطبية المميزة",
      featuredDoctorsHeading: "أطباؤنا المميزون",
      featuredServicesHeading: "الخدمات الطبية",
      aboutHeading: "عن مستشفى النخبة هايكير",
      viewAllDepartments: "عرض جميع الأقسام",
      viewAllDoctors: "عرض جميع الأطباء",
      viewAllServices: "عرض جميع الخدمات",
      contactEntryHeading: "المواعيد والاستفسارات",
      contactEntryBody:
        "يمكنكم استعراض الفروع والتواصل مع فريق الاستقبال لطلب موعد أو استفسار.",
      contactCta: "الفروع والتواصل",
      bookingCta: "طلب موعد",
    },
    about: {
      title: "عن المستشفى | مستشفى النخبة هايكير",
      description:
        "تعرف على رسالة ورؤية وقيم مستشفى النخبة هايكير وخدماته الطبية.",
      summaryHeading: "نبذة عن المستشفى",
      detailsHeading: "رسالتنا ورعايتنا",
      missionHeading: "الرسالة",
      visionHeading: "الرؤية",
      valuesHeading: "القيم الأساسية",
    },
    departments: {
      title: "الأقسام والتخصصات | مستشفى النخبة هايكير",
      description: "استكشف الأقسام والتخصصات الطبية المتاحة في المستشفى.",
      viewDetails: "تفاصيل القسم",
      relatedDoctorsHeading: "أطباء القسم",
      relatedServicesHeading: "خدمات القسم",
      noRelatedDoctors: "لا يوجد أطباء منشورون مرتبطون بهذا القسم حالياً.",
      noRelatedServices: "لا توجد خدمات منشورة مرتبطة بهذا القسم حالياً.",
      bookingSlotHeading: "مدخل طلب الموعد",
      bookingSlotBody:
        "يمكنكم تجهيز رسالة طلب موعد لهذا القسم عبر WhatsApp أو استكمال نموذج الطلب المباشر.",
      bookingSlotCta: "الانتقال إلى صفحة طلب الموعد الكاملة",
      whatsappAvailable: "يتاح تنسيق الموعد عبر واتساب لهذا القسم عند توثيق القناة.",
      whatsappUnavailable: "لا يتاح التنسيق عبر واتساب لهذا القسم حالياً.",
    },
    doctors: {
      title: "الأطباء | مستشفى النخبة هايكير",
      description: "دليل الأطباء والاستشاريين ومواعيد العيادات المعلوماتية.",
      searchSlotHeading: "البحث والتصفية",
      searchSlotLabel: "ابحث باسم الطبيب أو التخصص",
      searchSlotPlaceholder: "مثال: قلب، أطفال، Cardiology...",
      searchSlotNote:
        "يدعم البحث الأسماء العربية والإنجليزية وتطبيع الهمزات والتاء المربوطة.",
      viewProfile: "عرض ملف الطبيب",
      specialtyLabel: "التخصص",
      titleLabel: "المسمى الوظيفي",
      departmentsLabel: "الأقسام",
      branchesLabel: "الفروع",
      qualificationsLabel: "المؤهلات العلمية",
      scheduleLabel: "مواعيد العيادة (معلوماتي فقط)",
      scheduleDisclaimer:
        "المواعيد المعروضة إرشادية فقط ويتم تأكيد الموعد عبر فريق الاستقبال.",
      bioHeading: "السيرة المهنية",
      acceptingBookings: "يستقبل طلبات المواعيد",
      notAcceptingBookings: "لا يستقبل طلبات مواعيد إلكترونية حالياً",
      bookingSlotHeading: "طلب موعد مع الطبيب",
      bookingSlotBody:
        "يمكنكم تجهيز رسالة طلب موعد عبر WhatsApp أو تعبئة نموذج الطلب المباشر لهذا الطبيب.",
      bookingSlotCta: "الانتقال إلى صفحة طلب الموعد الكاملة",
    },
    services: {
      title: "الخدمات الطبية | مستشفى النخبة هايكير",
      description: "قائمة الخدمات الطبية والتشخيصية والعلاجية المنشورة.",
      departmentLabel: "القسم التابع",
    },
    emergency: {
      title: "الطوارئ | مستشفى النخبة هايكير",
      description: "معلومات الوصول لقسم الطوارئ وساعات العمل والإرشادات الأولية.",
      hotlineHeading: "رقم الطوارئ المباشر",
      hoursHeading: "ساعات العمل",
      defaultHours: "قسم الطوارئ يعمل على مدار 24 ساعة طوال أيام الأسبوع.",
      addressHeading: "عنوان الوصول",
      mapLinkLabel: "فتح الموقع على الخريطة",
      instructionsHeading: "إرشادات الوصول الأولية",
      branchesHeading: "أرقام الطوارئ في الفروع",
      channelSlotHeading: "التواصل السريع للطوارئ",
      channelSlotBody:
        "يتاح الاتصال المباشر والتواصل عبر WhatsApp الموثق لحالات الطوارئ دون بيانات موعد.",
    },
    articles: {
      title: "المقالات والتوعية الطبية | مستشفى النخبة هايكير",
      description: "مقالات طبية ونصائح صحية وأخبار المستشفى.",
      publishedAtLabel: "تاريخ النشر",
      categoryLabel: "التصنيف",
      authorLabel: "بقلم",
      departmentLabel: "القسم ذو الصلة",
      readMore: "قراءة المقال",
      categories: {
        "health-tips": "نصائح صحية",
        "hospital-news": "أخبار المستشفى",
        "medical-guide": "دليل طبي",
      },
    },
    faq: {
      title: "الأسئلة الشائعة | مستشفى النخبة هايكير",
      description: "إجابات الأسئلة الشائعة حول المواعيد والأقسام والطوارئ.",
      medicallyReviewed: "مُراجع طبياً",
      reviewPending: "قيد المراجعة الطبية",
      categories: {
        general: "عام",
        appointments: "المواعيد",
        emergency: "الطوارئ",
        departments: "الأقسام",
      },
    },
    contact: {
      title: "التواصل والفروع | مستشفى النخبة هايكير",
      description: "بيانات الاتصال الرسمية وفروع المستشفى وساعات العمل.",
      mainChannelsHeading: "قنوات التواصل الرئيسية",
      phoneLabel: "الهاتف الرئيسي",
      whatsappAppointmentsLabel: "واتساب المواعيد",
      whatsappInquiriesLabel: "واتساب الاستفسارات",
      emailLabel: "البريد الإلكتروني",
      addressLabel: "العنوان",
      hoursLabel: "ساعات العمل",
      branchesHeading: "فروع المستشفى",
      primaryBranchLabel: "الفرع الرئيسي",
      mapLinkLabel: "عرض على الخريطة",
      inquirySlotHeading: "الاستفسارات العامة عبر WhatsApp أو النموذج",
      inquirySlotBody:
        "يمكنكم بدء محادثة استفسار مستقلة عبر WhatsApp أو إرسال استفسار عبر نموذج الموقع.",
      inquirySlotCta: "فتح نموذج الاستفسار العام",
    },
    privacy: {
      title: "سياسة الخصوصية | مستشفى النخبة هايكير",
      description: "سياسة الخصوصية وحماية بيانات الزوار وشروط الاستخدام.",
      updatedAtLabel: "آخر تحديث",
      termsHeading: "شروط الاستخدام",
    },
    search: {
      heading: "البحث والتصفية",
      queryLabel: "كلمات البحث",
      departmentsPlaceholder: "ابحث باسم القسم أو الوصف...",
      doctorsPlaceholder: "ابحث باسم الطبيب أو التخصص بالعربية أو الإنجليزية...",
      servicesPlaceholder: "ابحث باسم الخدمة الطبية...",
      articlesPlaceholder: "ابحث بعنوان المقال أو الملخص...",
      departmentFilterLabel: "القسم",
      specialtyFilterLabel: "التخصص",
      branchFilterLabel: "الفرع",
      allDepartments: "جميع الأقسام",
      allSpecialties: "جميع التخصصات",
      allBranches: "جميع الفروع",
      submitLabel: "بحث وتطبيق الفلاتر",
      clearFilters: "مسح الفلاتر",
      resultsSummaryPrefix: "عدد النتائج المطابقة:",
      noResultsTitle: "لا توجد نتائج مطابقة",
      noResultsBody:
        "لم يتم العثور على سجلات تطابق معايير البحث الحالية. يمكنك تعديل الكلمات أو مسح الفلاتر.",
    },
    booking: {
      title: "طلب موعد أو استفسار | مستشفى النخبة هايكير",
      description:
        "تجهيز رسالة طلب موعد عبر WhatsApp أو إرسال طلب حجز واستفسار لفريق المستشفى.",
      pageHeading: "طلب موعد أو استفسار",
      whatsappSectionHeading: "طلب موعد عبر WhatsApp",
      whatsappSectionIntro:
        "اختر القسم والطبيب والفترة المفضلة لتجهيز رسالة جاهزة لإرسالها إلى فريق الاستقبال عبر WhatsApp.",
      formSectionHeading: "نموذج طلب موعد أو استفسار عبر الموقع",
      formSectionIntro:
        "يمكنك إرسال بيانات التواصل ليقوم فريق الاستقبال بمتابعة طلبك وتأكيد الموعد هاتفياً أو عبر WhatsApp.",
      requestTypeLabel: "نوع الطلب",
      appointmentType: "طلب موعد",
      inquiryType: "استفسار عام",
      departmentLabel: "القسم الطبي",
      selectDepartment: "اختر القسم الطبي",
      lockedDepartmentNote: "القسم محدد مسبقاً من هذه الصفحة.",
      doctorLabel: "الطبيب",
      selectDoctor: "اختر الطبيب",
      optionalDoctor: "اختر الطبيب (اختياري)",
      lockedDoctorNote: "الطبيب محدد مسبقاً من ملفه الشخصي.",
      doctorNotAcceptingNotice:
        "هذا الطبيب لا يستقبل طلبات مواعيد إلكترونية حالياً؛ لذلك تم تعطيل متابعة طلب الموعد عبر WhatsApp.",
      noEligibleDoctorsNotice:
        "لا يوجد أطباء مرتبطون يستقبلون طلبات المواعيد في هذا القسم حالياً؛ يمكنك اختيار قسم آخر أو التواصل العام.",
      branchLabel: "الفرع",
      optionalBranch: "اختياري — أي فرع",
      preferredPeriodLabel: "الفترة المفضلة",
      selectPreferredPeriod: "اختر الفترة المفضلة",
      periods: {
        morning: "صباحاً",
        evening: "مساءً",
        any: "أي وقت متاح",
      },
      preferredDateLabel: "التاريخ المفضل (اختياري)",
      preferredDateHint: "صيغة التاريخ YYYY-MM-DD",
      timezoneNote:
        "تُعرض وتُفسَّر جميع التفضيلات بتوقيت المستشفى المحلي (توقيت القاهرة).",
      confirmationDisclaimer:
        "يتولى فريق المستشفى تأكيد الموعد بعد إرسال الطلب عبر WhatsApp",
      whatsappOpensNotice:
        "يفتح الرابط تطبيق WhatsApp برسالة جاهزة ولا يقوم بحجز موعد فوري أو آلي داخل الموقع.",
      whatsappPreviewLabel: "معاينة نص رسالة WhatsApp",
      whatsappActionLabel: "فتح WhatsApp لإرسال الطلب",
      whatsappDisabledNotice: "رابط WhatsApp غير متاح حالياً:",
      whatsappInquiryActionLabel: "فتح محادثة استفسار عام عبر WhatsApp",
      emergencyCallActionLabel: "اتصال سريع برقم الطوارئ",
      emergencyWhatsappActionLabel: "تواصل طوارئ عبر WhatsApp",
      patientNameLabel: "الاسم الكامل",
      phoneLabel: "رقم الهاتف",
      phonePlaceholder: "مثال: +201001234567",
      emailLabel: "البريد الإلكتروني (اختياري)",
      submitFormLabel: "إرسال الطلب",
      submittingLabel: "جارٍ إرسال الطلب...",
      formSuccessTitle: "تم استلام طلبك بنجاح",
      formSuccessMessage:
        "تم تسجيل طلبك وسيتولى فريق المستشفى التواصل معك لتأكيد الموعد أو الرد على استفسارك.",
      formSourceUnavailableTitle: "تعذر حفظ الطلب مؤقتاً",
      formSourceUnavailableMessage:
        "قاعدة البيانات غير متاحة حالياً. يمكنك استخدام رابط WhatsApp الموثق أو صفحة التواصل والفروع.",
      formValidationSummary:
        "يرجى مراجعة الحقول المميزة أدناه وتصحيح الأخطاء قبل الإرسال.",
      validation: {
        patientNameRequired: "يرجى إدخال الاسم الكامل.",
        patientNameTooShort: "يجب أن يتكون الاسم من حرفين على الأقل.",
        patientNameInvalid: "أدخل اسمًا لا يتجاوز 120 حرفًا في سطر واحد.",
        phoneRequired: "يرجى إدخال رقم الهاتف.",
        phoneInvalid: "يرجى إدخال رقم هاتف صحيح مكون من 7 إلى 15 رقماً.",
        emailInvalid: "يرجى إدخال بريد إلكتروني صحيح.",
        requestTypeInvalid: "نوع الطلب غير صالح.",
        preferredPeriodRequired: "يرجى اختيار الفترة المفضلة للموعد.",
        preferredPeriodInvalid: "الفترة المفضلة المختارة غير صالحة.",
        preferredDateInvalid: "صيغة التاريخ المفضل غير صالحة.",
        departmentRequired: "يرجى اختيار القسم الطبي أولاً.",
        departmentIneligible: "القسم المحدد غير متاح حاليًا. اختر قسمًا آخر.",
        doctorRequired: "يرجى اختيار طبيب من القسم المحدد.",
        branchIneligible: "الفرع المحدد غير متاح حاليًا. اختر فرعًا آخر أو اترك الحقل فارغًا.",
        unverifiedChannel:
          "لم يتم توثيق قناة WhatsApp الرسمية من إدارة المستشفى بعد.",
        invalidPhoneChannel: "رقم WhatsApp المعتمد للقناة غير مكتمل أو غير صالح.",
        doctorIneligible:
          "الطبيب المحدد غير متاح حالياً لطلبات المواعيد في هذا القسم.",
        departmentWhatsappDisabled:
          "التنسيق عبر WhatsApp غير مفعّل لهذا القسم حالياً.",
      },
    },
  },
  en: {
    site: {
      defaultHospitalName: "Hi-Care Elite Hospital",
      skipToContent: "Skip to main content",
      alternateLanguageLabel: "العربية",
      copyright: "All rights reserved — Hi-Care Elite Hospital",
    },
    nav: {
      mainLabel: "Main navigation",
      footerLabel: "Footer navigation",
      home: "Home",
      about: "About",
      departments: "Departments",
      doctors: "Doctors",
      services: "Services",
      booking: "Book Appointment",
      emergency: "Emergency",
      articles: "Articles",
      faq: "FAQ",
      contact: "Contact & Branches",
      privacy: "Privacy Policy",
    },
    breadcrumbs: {
      label: "Breadcrumb",
      home: "Home",
    },
    states: {
      emptyList: "No published content is currently available in this section.",
      sourceUnavailableTitle: "Data Source Temporarily Unavailable",
      sourceUnavailableBody:
        "Unable to connect to the database right now. Please try again shortly or use our verified contact pages.",
      arabicFallbackNotice: "This content is currently available in Arabic.",
      translationUnavailableNotice: "The requested translation is unavailable.",
      unverifiedChannelTitle: "Contact Channel Pending Verification",
      unverifiedChannelBody:
        "Official hospital contact numbers have not yet been verified by administration; direct clickable channels are disabled until verification.",
      notFoundTitle: "Page Not Found (404)",
      notFoundBody:
        "The requested page could not be found or is not currently published.",
      backHome: "Back to Home",
      privacyUnapprovedNotice:
        "Notice: This privacy policy draft is awaiting final legal approval from hospital administration.",
    },
    home: {
      title: "Home | Hi-Care Elite Hospital",
      description:
        "Hi-Care Elite Hospital — specialized medical care and 24/7 emergency services.",
      heroDefaultTitle: "Hi-Care Elite Hospital",
      heroDefaultSubtitle:
        "Comprehensive healthcare delivered with high safety and quality standards across specialized departments.",
      heroDefaultCta: "Explore Departments",
      emergencyHeading: "24/7 Emergency Services",
      emergencyLinkLabel: "Go to Emergency Page",
      featuredDepartmentsHeading: "Featured Departments",
      featuredDoctorsHeading: "Featured Doctors",
      featuredServicesHeading: "Medical Services",
      aboutHeading: "About Hi-Care Elite Hospital",
      viewAllDepartments: "View All Departments",
      viewAllDoctors: "View All Doctors",
      viewAllServices: "View All Services",
      contactEntryHeading: "Appointments & Inquiries",
      contactEntryBody:
        "Browse our branches and reach our reception team for appointment requests or general inquiries.",
      contactCta: "Contact & Branches",
      bookingCta: "Request Appointment",
    },
    about: {
      title: "About Us | Hi-Care Elite Hospital",
      description:
        "Learn about Hi-Care Elite Hospital's mission, vision, values, and medical care.",
      summaryHeading: "Hospital Overview",
      detailsHeading: "Our Mission & Care",
      missionHeading: "Mission",
      visionHeading: "Vision",
      valuesHeading: "Core Values",
    },
    departments: {
      title: "Departments | Hi-Care Elite Hospital",
      description: "Explore published medical departments and specialties.",
      viewDetails: "Department Details",
      relatedDoctorsHeading: "Department Doctors",
      relatedServicesHeading: "Department Services",
      noRelatedDoctors:
        "No published doctors are currently linked to this department.",
      noRelatedServices:
        "No published services are currently linked to this department.",
      bookingSlotHeading: "Appointment Request Entry",
      bookingSlotBody:
        "Prepare a WhatsApp appointment request for this department or submit via the website request form.",
      bookingSlotCta: "Open Full Booking Page",
      whatsappAvailable:
        "WhatsApp appointment coordination is enabled for this department once channels are verified.",
      whatsappUnavailable:
        "WhatsApp coordination is not enabled for this department.",
    },
    doctors: {
      title: "Doctors | Hi-Care Elite Hospital",
      description:
        "Directory of physicians, specialists, and informational clinic schedules.",
      searchSlotHeading: "Search & Filters",
      searchSlotLabel: "Search by doctor name or specialty",
      searchSlotPlaceholder: "e.g., Cardiology, Pediatrics, أحمد...",
      searchSlotNote:
        "Supports bilingual Arabic/English matching and Arabic character normalization.",
      viewProfile: "View Doctor Profile",
      specialtyLabel: "Specialty",
      titleLabel: "Title",
      departmentsLabel: "Departments",
      branchesLabel: "Branches",
      qualificationsLabel: "Qualifications",
      scheduleLabel: "Clinic Schedule (Informational Only)",
      scheduleDisclaimer:
        "Displayed schedules are informational only; final times are confirmed by reception.",
      bioHeading: "Biography",
      acceptingBookings: "Accepting appointment requests",
      notAcceptingBookings: "Not currently accepting online appointment requests",
      bookingSlotHeading: "Request an Appointment",
      bookingSlotBody:
        "Prepare a WhatsApp appointment message pre-filled for this doctor or use the full booking form.",
      bookingSlotCta: "Open Full Booking Page",
    },
    services: {
      title: "Medical Services | Hi-Care Elite Hospital",
      description: "Published diagnostic and therapeutic medical services.",
      departmentLabel: "Department",
    },
    emergency: {
      title: "Emergency | Hi-Care Elite Hospital",
      description:
        "Emergency access details, 24/7 operating hours, and arrival instructions.",
      hotlineHeading: "Emergency Hotline",
      hoursHeading: "Operating Hours",
      defaultHours: "Emergency department operates 24 hours a day, 7 days a week.",
      addressHeading: "Location & Address",
      mapLinkLabel: "Open Location on Map",
      instructionsHeading: "Arrival Instructions",
      branchesHeading: "Branch Emergency Contacts",
      channelSlotHeading: "Verified Emergency Channels",
      channelSlotBody:
        "Direct emergency calling and WhatsApp guidance are available once verified without appointment context.",
    },
    articles: {
      title: "Articles & Health Education | Hi-Care Elite Hospital",
      description: "Medical articles, health tips, and hospital updates.",
      publishedAtLabel: "Published",
      categoryLabel: "Category",
      authorLabel: "Author",
      departmentLabel: "Related Department",
      readMore: "Read Article",
      categories: {
        "health-tips": "Health Tips",
        "hospital-news": "Hospital News",
        "medical-guide": "Medical Guide",
      },
    },
    faq: {
      title: "Frequently Asked Questions | Hi-Care Elite Hospital",
      description:
        "Answers to common questions about appointments, departments, and emergency care.",
      medicallyReviewed: "Medically Reviewed",
      reviewPending: "Pending Medical Review",
      categories: {
        general: "General",
        appointments: "Appointments",
        emergency: "Emergency",
        departments: "Departments",
      },
    },
    contact: {
      title: "Contact & Branches | Hi-Care Elite Hospital",
      description: "Official contact channels, hospital branches, and hours.",
      mainChannelsHeading: "Main Contact Channels",
      phoneLabel: "Main Phone",
      whatsappAppointmentsLabel: "Appointments WhatsApp",
      whatsappInquiriesLabel: "Inquiries WhatsApp",
      emailLabel: "Email",
      addressLabel: "Address",
      hoursLabel: "Working Hours",
      branchesHeading: "Hospital Branches",
      primaryBranchLabel: "Primary Branch",
      mapLinkLabel: "View on Map",
      inquirySlotHeading: "General Inquiries via WhatsApp or Form",
      inquirySlotBody:
        "Start an independent general inquiry via WhatsApp or submit an inquiry through the website form.",
      inquirySlotCta: "Open General Inquiry Form",
    },
    privacy: {
      title: "Privacy Policy | Hi-Care Elite Hospital",
      description: "Privacy policy, visitor data practices, and terms of use.",
      updatedAtLabel: "Last Updated",
      termsHeading: "Terms of Use",
    },
    search: {
      heading: "Search & Filters",
      queryLabel: "Search keywords",
      departmentsPlaceholder: "Search by department name or summary...",
      doctorsPlaceholder: "Search by doctor name or specialty (AR or EN)...",
      servicesPlaceholder: "Search by medical service name...",
      articlesPlaceholder: "Search by article title or summary...",
      departmentFilterLabel: "Department",
      specialtyFilterLabel: "Specialty",
      branchFilterLabel: "Branch",
      allDepartments: "All Departments",
      allSpecialties: "All Specialties",
      allBranches: "All Branches",
      submitLabel: "Search & Apply Filters",
      clearFilters: "Clear Filters",
      resultsSummaryPrefix: "Matching results:",
      noResultsTitle: "No Matching Results",
      noResultsBody:
        "No published records match your current search or filter criteria. Try adjusting your keywords or clearing filters.",
    },
    booking: {
      title: "Book Appointment or Inquiry | Hi-Care Elite Hospital",
      description:
        "Prepare a WhatsApp appointment request or submit an appointment/inquiry form to the hospital reception team.",
      pageHeading: "Book Appointment or Inquiry",
      whatsappSectionHeading: "Request Appointment via WhatsApp",
      whatsappSectionIntro:
        "Select a department, eligible doctor, and preferred period to prepare a message for our reception team on WhatsApp.",
      formSectionHeading: "Website Appointment & Inquiry Form",
      formSectionIntro:
        "Submit your contact details so our reception team can follow up and confirm your request by phone or WhatsApp.",
      requestTypeLabel: "Request Type",
      appointmentType: "Appointment Request",
      inquiryType: "General Inquiry",
      departmentLabel: "Medical Department",
      selectDepartment: "Select a department",
      lockedDepartmentNote: "Department is pre-selected from this page.",
      doctorLabel: "Doctor",
      selectDoctor: "Select a doctor",
      optionalDoctor: "Select a doctor (optional)",
      lockedDoctorNote: "Doctor is pre-selected from their profile.",
      doctorNotAcceptingNotice:
        "This doctor is not currently accepting online appointment requests; WhatsApp appointment continuation is disabled.",
      noEligibleDoctorsNotice:
        "No linked doctors are currently accepting appointment requests in this department; please pick another department or contact reception.",
      branchLabel: "Branch",
      optionalBranch: "Optional — any branch",
      preferredPeriodLabel: "Preferred Period",
      selectPreferredPeriod: "Select preferred period",
      periods: {
        morning: "Morning",
        evening: "Evening",
        any: "Any available time",
      },
      preferredDateLabel: "Preferred Date (optional)",
      preferredDateHint: "Format YYYY-MM-DD",
      timezoneNote:
        "All date and period preferences refer to the hospital's local timezone (Cairo time).",
      confirmationDisclaimer:
        "The hospital team will confirm the appointment after you send the request via WhatsApp",
      whatsappOpensNotice:
        "This link opens WhatsApp with a pre-filled message and does not create or confirm an instant booking on the website.",
      whatsappPreviewLabel: "WhatsApp Message Preview",
      whatsappActionLabel: "Open WhatsApp to Send Request",
      whatsappDisabledNotice: "WhatsApp link is currently unavailable:",
      whatsappInquiryActionLabel: "Start General Inquiry on WhatsApp",
      emergencyCallActionLabel: "Quick Emergency Call",
      emergencyWhatsappActionLabel: "Emergency WhatsApp Contact",
      patientNameLabel: "Full Name",
      phoneLabel: "Phone Number",
      phonePlaceholder: "e.g., +201001234567",
      emailLabel: "Email (optional)",
      submitFormLabel: "Submit Request",
      submittingLabel: "Submitting request...",
      formSuccessTitle: "Request Received",
      formSuccessMessage:
        "Your request has been recorded. Our hospital team will contact you to confirm the appointment or answer your inquiry.",
      formSourceUnavailableTitle: "Unable to Save Request Right Now",
      formSourceUnavailableMessage:
        "The database is temporarily unavailable. Please use the verified WhatsApp link or our Contact & Branches page.",
      formValidationSummary:
        "Please review the highlighted fields below and fix the errors before submitting.",
      validation: {
        patientNameRequired: "Please enter your full name.",
        patientNameTooShort: "Full name must be at least 2 characters.",
        patientNameInvalid: "Enter a name on one line with no more than 120 characters.",
        phoneRequired: "Please enter your phone number.",
        phoneInvalid: "Please enter a valid phone number with 7 to 15 digits.",
        emailInvalid: "Please enter a valid email address.",
        requestTypeInvalid: "Invalid request type.",
        preferredPeriodRequired: "Please select a preferred period.",
        preferredPeriodInvalid: "Selected preferred period is invalid.",
        preferredDateInvalid: "Preferred date format is invalid.",
        departmentRequired: "Please select a medical department first.",
        departmentIneligible: "The selected department is currently unavailable. Choose another department.",
        doctorRequired: "Please select a doctor from the chosen department.",
        branchIneligible: "The selected branch is currently unavailable. Choose another branch or leave this field blank.",
        unverifiedChannel:
          "Official WhatsApp channel has not yet been verified by hospital administration.",
        invalidPhoneChannel:
          "The configured WhatsApp channel number is missing or invalid.",
        doctorIneligible:
          "The selected doctor is not currently eligible for appointment requests in this department.",
        departmentWhatsappDisabled:
          "WhatsApp coordination is currently disabled for this department.",
      },
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
