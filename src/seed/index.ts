import config from "@payload-config";
import { getPayload, type Payload } from "payload";
import type { Faq } from "../payload-types";

type LexicalTextNode = {
  type: "text";
  detail: number;
  format: number;
  mode: "normal";
  style: string;
  text: string;
  version: number;
};

type LexicalParagraphNode = {
  type: "paragraph";
  format: "";
  indent: number;
  version: number;
  direction: "rtl" | "ltr";
  textFormat: number;
  textStyle: string;
  children: LexicalTextNode[];
};

type LexicalDocument = {
  root: {
    type: "root";
    format: "";
    indent: number;
    version: number;
    direction: "rtl" | "ltr";
    children: LexicalParagraphNode[];
  };
};

function createRichText(
  paragraphs: string[],
  direction: "rtl" | "ltr",
): LexicalDocument {
  return {
    root: {
      type: "root",
      format: "",
      indent: 0,
      version: 1,
      direction,
      children: paragraphs.map((text) => ({
        type: "paragraph",
        format: "",
        indent: 0,
        version: 1,
        direction,
        textFormat: 0,
        textStyle: "",
        children: [
          {
            type: "text",
            detail: 0,
            format: 0,
            mode: "normal",
            style: "",
            text,
            version: 1,
          },
        ],
      })),
    },
  };
}

type SlugCollection =
  | "branches"
  | "departments"
  | "doctors"
  | "services"
  | "articles";

async function findIdBySlug(
  payload: Payload,
  collection: SlugCollection,
  slug: string,
): Promise<number | null> {
  const existing = await payload.find({
    collection,
    where: { slug: { equals: slug } },
    limit: 1,
    locale: "ar",
    overrideAccess: true,
  });

  return existing.docs.length > 0 ? existing.docs[0].id : null;
}

async function seedBranches(payload: Payload) {
  const branchesInput = [
    {
      slug: "main-branch",
      ar: {
        name: "الفرع الرئيسي — مستشفى النخبة هايكير",
        address:
          "شارع الرعاية الطبية الرئيسي، حي النخبة (عنوان تجريبي لحين اعتماد العنوان الرسمي)",
        workingHours:
          "العيادات الخارجية: السبت – الخميس، 9:00 صباحاً – 9:00 مساءً | الطوارئ: 24 ساعة يومياً",
      },
      en: {
        name: "Main Branch — Hi-Care Elite Hospital",
        address:
          "Main Medical Care Avenue, Elite District (Demo placeholder pending official address verification)",
        workingHours:
          "Outpatient Clinics: Sat–Thu, 9:00 AM – 9:00 PM | Emergency: 24/7",
      },
      shared: {
        phone: "+20-000-000-0100",
        emergencyPhone: "+20-000-000-0911",
        whatsappNumber: "+20-000-000-0101",
        mapUrl: "https://maps.google.com/?q=Hi-Care+Hospital+Main+Branch",
        isPrimary: true,
        channelVerified: false,
      },
    },
    {
      slug: "specialty-clinics-branch",
      ar: {
        name: "فرع العيادات التخصصية",
        address:
          "محور الخدمات الطبية، المنطقة الشرقية (عنوان تجريبي لحين اعتماد العنوان الرسمي)",
        workingHours:
          "العيادات التخصصية: السبت – الخميس، 10:00 صباحاً – 8:00 مساءً",
      },
      en: {
        name: "Specialty Clinics Branch",
        address:
          "Medical Services Corridor, East Zone (Demo placeholder pending official address verification)",
        workingHours: "Specialty Clinics: Sat–Thu, 10:00 AM – 8:00 PM",
      },
      shared: {
        phone: "+20-000-000-0200",
        emergencyPhone: "+20-000-000-0911",
        whatsappNumber: "+20-000-000-0201",
        mapUrl: "https://maps.google.com/?q=Hi-Care+Specialty+Clinics",
        isPrimary: false,
        channelVerified: false,
      },
    },
  ];

  const branchIds: Record<string, number> = {};

  for (const item of branchesInput) {
    const existingId = await findIdBySlug(payload, "branches", item.slug);
    let docId: number;

    if (existingId !== null) {
      docId = existingId;
      await payload.update({
        collection: "branches",
        id: docId,
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          slug: item.slug,
          _status: "published",
        },
      });
    } else {
      const created = await payload.create({
        collection: "branches",
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          slug: item.slug,
          _status: "published",
        },
      });
      docId = created.id;
    }

    await payload.update({
      collection: "branches",
      id: docId,
      locale: "en",
      overrideAccess: true,
      data: {
        ...item.en,
        _status: "published",
      },
    });

    branchIds[item.slug] = docId;
  }

  return branchIds;
}

async function seedDepartments(payload: Payload) {
  const departmentsInput = [
    {
      slug: "cardiology",
      ar: {
        name: "طب القلب والأوعية الدموية",
        shortDescription:
          "تشخيص وعلاج أمراض القلب والشرايين باستخدام أحدث تقنيات الفحص والتصوير القلبي.",
        description: createRichText(
          [
            "يقدم قسم طب القلب والأوعية الدموية في مستشفى النخبة هايكير رعاية متكاملة تشمل الفحوصات الوقائية، تخطيط القلب، الإيكو، ومتابعة الحالات المزمنة.",
            "يعمل الفريق الطبي على تنسيق خطط علاجية مخصصة لكل مريض مع إمكانية حجز المواعيد أو الاستفسار عبر القنوات المعتمدة.",
          ],
          "rtl",
        ),
        seo: {
          title: "قسم طب القلب والأوعية الدموية | مستشفى النخبة هايكير",
          description:
            "رعاية متقدمة لأمراض القلب والشرايين وفحوصات القلب الدورية في مستشفى النخبة هايكير.",
        },
      },
      en: {
        name: "Cardiology",
        shortDescription:
          "Comprehensive diagnosis and management of cardiovascular conditions with modern cardiac imaging and diagnostics.",
        description: createRichText(
          [
            "The Cardiology Department at Hi-Care Elite Hospital delivers preventive screening, ECG, echocardiography, and chronic cardiac care.",
            "Our specialists design individualized care plans with convenient appointment request coordination.",
          ],
          "ltr",
        ),
        seo: {
          title: "Cardiology Department | Hi-Care Elite Hospital",
          description:
            "Specialized heart and vascular care, diagnostics, and preventive cardiology at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        isFeatured: true,
        displayOrder: 1,
        whatsappAvailable: true,
      },
    },
    {
      slug: "pediatrics",
      ar: {
        name: "طب الأطفال وحديثي الولادة",
        shortDescription:
          "متابعة صحة الأطفال ونموهم وتطعيماتهم وعلاج الحالات الحادة والمزمنة في بيئة صديقة للأسرة.",
        description: createRichText(
          [
            "يوفر قسم طب الأطفال رعاية شاملة للأطفال من عمر حديثي الولادة وحتى المراهقة، تشمل المتابعة الدورية والتطعيمات واستشارات التغذية.",
            "نحرص على التواصل الواضح مع الأهل وتوفير إرشادات واضحة لزيارات المتابعة والحالات الطارئة.",
          ],
          "rtl",
        ),
        seo: {
          title: "قسم طب الأطفال | مستشفى النخبة هايكير",
          description:
            "خدمات طبية متكاملة للأطفال وحديثي الولادة بإشراف استشاريي طب الأطفال.",
        },
      },
      en: {
        name: "Pediatrics",
        shortDescription:
          "Family-centered care covering child growth monitoring, immunizations, and acute and chronic pediatric conditions.",
        description: createRichText(
          [
            "Our Pediatrics Department supports infants, children, and adolescents through preventive checkups, vaccinations, and specialist consultations.",
            "We prioritize clear communication with parents for routine follow-ups and urgent pediatric guidance.",
          ],
          "ltr",
        ),
        seo: {
          title: "Pediatrics Department | Hi-Care Elite Hospital",
          description:
            "Dedicated medical care for newborns, children, and adolescents at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        isFeatured: true,
        displayOrder: 2,
        whatsappAvailable: true,
      },
    },
    {
      slug: "orthopedics",
      ar: {
        name: "جراحة العظام والمفاصل",
        shortDescription:
          "تشخيص وعلاج إصابات العظام والمفاصل والعمود الفقري وإصابات الملاعب وبرامج التأهيل.",
        description: createRichText(
          [
            "يتخصص قسم جراحة العظام في علاج آلام المفاصل والكسور وإصابات الأربطة، مع تنسيق برامج العلاج الطبيعي وإعادة التأهيل.",
            "يقيّم الاستشاريون كل حالة سريرياً وإشعاعياً لاختيار المسار العلاجي الأنسب سواء تحفظياً أو جراحياً.",
          ],
          "rtl",
        ),
        seo: {
          title: "قسم جراحة العظام | مستشفى النخبة هايكير",
          description:
            "علاج أمراض العظام والمفاصل وإصابات الملاعب وتأهيل الحركة في مستشفى النخبة هايكير.",
        },
      },
      en: {
        name: "Orthopedics",
        shortDescription:
          "Diagnosis and treatment of bone, joint, spine, and sports injuries alongside structured rehabilitation programs.",
        description: createRichText(
          [
            "The Orthopedics Department manages joint disorders, fractures, ligament injuries, and spine care in coordination with physiotherapy.",
            "Our specialists evaluate each patient to determine the safest conservative or surgical pathway.",
          ],
          "ltr",
        ),
        seo: {
          title: "Orthopedics Department | Hi-Care Elite Hospital",
          description:
            "Comprehensive orthopedic, joint, spine, and sports medicine care at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        isFeatured: true,
        displayOrder: 3,
        whatsappAvailable: true,
      },
    },
    {
      slug: "emergency-critical-care",
      ar: {
        name: "الطوارئ والرعاية الحرجة",
        shortDescription:
          "استقبال الحالات الحرجة والطارئة على مدار الساعة عبر مسار فرز سريع وتنسيق طبي مباشر.",
        description: createRichText(
          [
            "يعمل قسم الطوارئ والرعاية الحرجة على مدار 24 ساعة طوال أيام الأسبوع للتعامل مع الحالات الطبية الحادة.",
            "يرجى في الحالات المهددة للحياة التوجه مباشرة إلى مدخل الطوارئ أو الاتصال برقم الطوارئ المعتمد فور توفره.",
          ],
          "rtl",
        ),
        seo: {
          title: "الطوارئ والرعاية الحرجة | مستشفى النخبة هايكير",
          description:
            "رعاية طارئة متواصلة على مدار الساعة واستقبال سريع للحالات الحرجة.",
        },
      },
      en: {
        name: "Emergency & Critical Care",
        shortDescription:
          "24/7 emergency triage and critical care response with immediate clinical coordination.",
        description: createRichText(
          [
            "Our Emergency & Critical Care unit operates 24/7 to stabilize and treat acute medical and trauma cases.",
            "For urgent situations, proceed directly to the Emergency Entrance or call our designated emergency line.",
          ],
          "ltr",
        ),
        seo: {
          title: "Emergency & Critical Care | Hi-Care Elite Hospital",
          description:
            "24/7 emergency medicine and critical care stabilization at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        isFeatured: true,
        displayOrder: 4,
        whatsappAvailable: false,
      },
    },
  ];

  const departmentIds: Record<string, number> = {};

  for (const item of departmentsInput) {
    const existingId = await findIdBySlug(payload, "departments", item.slug);
    let docId: number;

    if (existingId !== null) {
      docId = existingId;
      await payload.update({
        collection: "departments",
        id: docId,
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          slug: item.slug,
          _status: "published",
        },
      });
    } else {
      const created = await payload.create({
        collection: "departments",
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          slug: item.slug,
          _status: "published",
        },
      });
      docId = created.id;
    }

    await payload.update({
      collection: "departments",
      id: docId,
      locale: "en",
      overrideAccess: true,
      data: {
        ...item.en,
        _status: "published",
      },
    });

    departmentIds[item.slug] = docId;
  }

  return departmentIds;
}

async function seedDoctors(
  payload: Payload,
  departmentIds: Record<string, number>,
  branchIds: Record<string, number>,
) {
  const doctorsInput = [
    {
      slug: "dr-ahmed-elmansouri",
      ar: {
        name: "د. أحمد المنصوري",
        title: "استشاري أول طب القلب والأوعية الدموية",
        specialty: "أمراض القلب التداخلية وقصور القلب",
        bio: createRichText(
          [
            "استشاري أمراض القلب بخبرة سريرية تزيد على 15 عاماً في تشخيص أمراض الشرايين التاجية وارتفاع ضغط الدم وتخطيط صدى القلب.",
          ],
          "rtl",
        ),
        qualifications: [
          { text: "دكتوراه أمراض القلب والأوعية الدموية" },
          { text: "زمالة التصوير القلبي التخصصي" },
        ],
        scheduleSummary:
          "السبت والإثنين والأربعاء: 11:00 صباحاً – 4:00 عصراً (مواعيد معلوماتية — يُرجى تأكيد الموعد عبر الاستقبال)",
        seo: {
          title: "د. أحمد المنصوري — استشاري طب القلب | مستشفى النخبة هايكير",
          description:
            "ملف د. أحمد المنصوري استشاري أول طب القلب والأوعية الدموية بمستشفى النخبة هايكير.",
        },
      },
      en: {
        name: "Dr. Ahmed El-Mansouri",
        title: "Senior Consultant Cardiologist",
        specialty: "Interventional Cardiology & Heart Failure",
        bio: createRichText(
          [
            "Senior cardiologist with over 15 years of clinical experience in coronary artery disease, hypertension management, and echocardiography.",
          ],
          "ltr",
        ),
        qualifications: [
          { text: "MD / Doctorate in Cardiovascular Medicine" },
          { text: "Fellowship in Advanced Cardiac Imaging" },
        ],
        scheduleSummary:
          "Sat, Mon, Wed: 11:00 AM – 4:00 PM (Informational schedule — confirmed by reception)",
        seo: {
          title:
            "Dr. Ahmed El-Mansouri — Cardiology Consultant | Hi-Care Elite Hospital",
          description:
            "Profile and informational clinic schedule for Dr. Ahmed El-Mansouri at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        departments: [departmentIds.cardiology],
        branches: [branchIds["main-branch"]],
        acceptingBookingRequests: true,
        isFeatured: true,
      },
    },
    {
      slug: "dr-sara-alkhatib",
      ar: {
        name: "د. سارة الخطيب",
        title: "استشاري طب الأطفال وحديثي الولادة",
        specialty: "طب الأطفال العام ومتابعة النمو",
        bio: createRichText(
          [
            "متخصصة في متابعة صحة الرضع والأطفال وبرامج التطعيمات وأمراض الجهاز التنفسي لدى الأطفال.",
          ],
          "rtl",
        ),
        qualifications: [
          { text: "ماجستير ودكتوراه طب الأطفال" },
          { text: "البورد العربي في طب الأطفال" },
        ],
        scheduleSummary:
          "الأحد والثلاثاء والخميس: 10:00 صباحاً – 3:00 عصراً (مواعيد معلوماتية)",
        seo: {
          title: "د. سارة الخطيب — استشاري طب الأطفال | مستشفى النخبة هايكير",
          description:
            "ملف د. سارة الخطيب استشاري طب الأطفال وحديثي الولادة بمستشفى النخبة هايكير.",
        },
      },
      en: {
        name: "Dr. Sara Al-Khatib",
        title: "Consultant Pediatrician & Neonatologist",
        specialty: "General Pediatrics & Child Development",
        bio: createRichText(
          [
            "Specialized in newborn and pediatric care, immunization schedules, and childhood respiratory conditions.",
          ],
          "ltr",
        ),
        qualifications: [
          { text: "Doctorate in Pediatrics" },
          { text: "Arab Board Certified in Pediatrics" },
        ],
        scheduleSummary:
          "Sun, Tue, Thu: 10:00 AM – 3:00 PM (Informational schedule)",
        seo: {
          title:
            "Dr. Sara Al-Khatib — Pediatrics Consultant | Hi-Care Elite Hospital",
          description:
            "Profile and informational clinic schedule for Dr. Sara Al-Khatib at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        departments: [departmentIds.pediatrics],
        branches: [
          branchIds["main-branch"],
          branchIds["specialty-clinics-branch"],
        ],
        acceptingBookingRequests: true,
        isFeatured: true,
      },
    },
    {
      slug: "dr-khaled-nassar",
      ar: {
        name: "د. خالد نصار",
        title: "استشاري جراحة العظام والمناظير",
        specialty: "مناظير المفاصل وإصابات الملاعب",
        bio: createRichText(
          [
            "خبرة متخصصة في جراحات الركبة والكتف بالمنظار وتقييم إصابات المفاصل والكسور وتنسيق خطط التأهيل.",
          ],
          "rtl",
        ),
        qualifications: [
          { text: "زمالة جراحة العظام ومناظير المفاصل" },
          { text: "عضو الجمعية الدولية لجراحة العظام" },
        ],
        scheduleSummary:
          "السبت والثلاثاء: 4:00 عصراً – 8:00 مساءً (مواعيد معلوماتية)",
        seo: {
          title: "د. خالد نصار — استشاري جراحة العظام | مستشفى النخبة هايكير",
          description:
            "ملف د. خالد نصار استشاري جراحة العظام وإصابات الملاعب بمستشفى النخبة هايكير.",
        },
      },
      en: {
        name: "Dr. Khaled Nassar",
        title: "Consultant Orthopedic & Arthroscopic Surgeon",
        specialty: "Joint Arthroscopy & Sports Injuries",
        bio: createRichText(
          [
            "Focused on arthroscopic knee and shoulder procedures, sports trauma management, and orthopedic rehabilitation.",
          ],
          "ltr",
        ),
        qualifications: [
          { text: "Fellowship in Orthopedic Arthroscopy" },
          { text: "Member of International Orthopedic Society" },
        ],
        scheduleSummary:
          "Sat & Tue: 4:00 PM – 8:00 PM (Informational schedule)",
        seo: {
          title:
            "Dr. Khaled Nassar — Orthopedic Consultant | Hi-Care Elite Hospital",
          description:
            "Profile and informational clinic schedule for Dr. Khaled Nassar at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        departments: [departmentIds.orthopedics],
        branches: [branchIds["specialty-clinics-branch"]],
        acceptingBookingRequests: true,
        isFeatured: true,
      },
    },
    {
      slug: "dr-mona-abdelrahman",
      ar: {
        name: "د. منى عبد الرحمن",
        title: "استشاري طب الطوارئ والرعاية الحرجة",
        specialty: "طب الطوارئ والإنعاش المتقدم",
        bio: createRichText(
          [
            "تقود فرق الفرز والاستجابة السريعة في قسم الطوارئ على مدار الساعة لضمان تقييم الحالات الحادة وفق أعلى المعايير.",
          ],
          "rtl",
        ),
        qualifications: [
          { text: "دكتوراه طب الطوارئ والرعاية الحرجة" },
          { text: "شهادة دعم الحياة القلبي المتقدم (ACLS)" },
        ],
        scheduleSummary:
          "تغطية قسم الطوارئ بنظام المناوبات على مدار 24 ساعة",
        seo: {
          title: "د. منى عبد الرحمن — استشاري طب الطوارئ | مستشفى النخبة هايكير",
          description:
            "ملف د. منى عبد الرحمن استشاري طب الطوارئ والرعاية الحرجة بمستشفى النخبة هايكير.",
        },
      },
      en: {
        name: "Dr. Mona Abdelrahman",
        title: "Consultant in Emergency & Critical Care",
        specialty: "Emergency Medicine & Resuscitation",
        bio: createRichText(
          [
            "Leads rapid triage and 24/7 emergency response teams to stabilize acute medical and surgical emergencies.",
          ],
          "ltr",
        ),
        qualifications: [
          { text: "MD in Emergency & Critical Care Medicine" },
          { text: "Advanced Cardiac Life Support (ACLS) Certified" },
        ],
        scheduleSummary: "24/7 Emergency Department rotational coverage",
        seo: {
          title:
            "Dr. Mona Abdelrahman — Emergency Consultant | Hi-Care Elite Hospital",
          description:
            "Profile for Dr. Mona Abdelrahman, Emergency & Critical Care Consultant at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        departments: [departmentIds["emergency-critical-care"]],
        branches: [branchIds["main-branch"]],
        acceptingBookingRequests: false,
        isFeatured: true,
      },
    },
  ];

  const doctorIds: Record<string, number> = {};

  for (const item of doctorsInput) {
    const existingId = await findIdBySlug(payload, "doctors", item.slug);
    let docId: number;

    if (existingId !== null) {
      docId = existingId;
      await payload.update({
        collection: "doctors",
        id: docId,
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          slug: item.slug,
          _status: "published",
        },
      });
    } else {
      const created = await payload.create({
        collection: "doctors",
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          slug: item.slug,
          _status: "published",
        },
      });
      docId = created.id;
    }

    await payload.update({
      collection: "doctors",
      id: docId,
      locale: "en",
      overrideAccess: true,
      data: {
        ...item.en,
        _status: "published",
      },
    });

    doctorIds[item.slug] = docId;
  }

  return doctorIds;
}

async function seedServices(
  payload: Payload,
  departmentIds: Record<string, number>,
) {
  const servicesInput = [
    {
      slug: "echocardiography-cardiac-screening",
      ar: {
        name: "فحص الإيكو وتقييم صحة القلب الشامل",
        shortDescription:
          "تصوير القلب بالموجات فوق الصوتية مع تخطيط القلب واستشارة تخصصية لتقييم كفاءة الصمامات والعضلة.",
        description: createRichText(
          [
            "خدمة تشخيصية دقيقة غير تداخلية تساعد في الكشف المبكر عن مشكلات الصمامات واضطرابات عضلة القلب.",
          ],
          "rtl",
        ),
        seo: {
          title: "فحص الإيكو وتقييم القلب | مستشفى النخبة هايكير",
          description:
            "تصوير القلب بالموجات فوق الصوتية وفحص صحة القلب في قسم طب القلب.",
        },
      },
      en: {
        name: "Echocardiography & Cardiac Screening",
        shortDescription:
          "Non-invasive cardiac ultrasound, ECG, and specialist evaluation of heart valves and ventricular function.",
        description: createRichText(
          [
            "An accurate, non-invasive diagnostic assessment for early detection of valve and myocardial conditions.",
          ],
          "ltr",
        ),
        seo: {
          title: "Echocardiography & Cardiac Screening | Hi-Care Elite Hospital",
          description:
            "Non-invasive heart ultrasound and preventive cardiac screening at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        department: departmentIds.cardiology,
        isFeatured: true,
      },
    },
    {
      slug: "pediatric-wellness-immunization",
      ar: {
        name: "برنامج متابعة نمو الطفل والتطعيمات",
        shortDescription:
          "زيارات دورية لمتابعة النمو الحركي والغذائي وتنفيذ جدول التطعيمات الأساسية بإشراف استشاري.",
        description: createRichText(
          [
            "يشمل البرنامج قياسات النمو الدورية، التقييم الغذائي، ومراجعة سجل التطعيمات وفق التوصيات الطبية المعتمدة.",
          ],
          "rtl",
        ),
        seo: {
          title: "متابعة نمو الطفل والتطعيمات | مستشفى النخبة هايكير",
          description:
            "برنامج شامل لمتابعة صحة الطفل وتطعيماته في قسم طب الأطفال.",
        },
      },
      en: {
        name: "Pediatric Wellness & Immunization Program",
        shortDescription:
          "Scheduled developmental checkups, nutritional guidance, and routine childhood immunizations.",
        description: createRichText(
          [
            "Includes regular growth tracking, nutrition advice, and adherence to recommended immunization schedules.",
          ],
          "ltr",
        ),
        seo: {
          title:
            "Pediatric Wellness & Immunization | Hi-Care Elite Hospital",
          description:
            "Routine child growth checkups and immunization services at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        department: departmentIds.pediatrics,
        isFeatured: true,
      },
    },
    {
      slug: "sports-injury-arthroscopy-rehab",
      ar: {
        name: "تقييم إصابات الملاعب ومناظير المفاصل",
        shortDescription:
          "فحص تخصصي لإصابات الركبة والكتف والأربطة مع تخطيط العلاج التحفظي أو التدخل بالمنظار.",
        description: createRichText(
          [
            "تقييم متكامل لإصابات الملاعب والغضاريف يجمع بين الفحص السريري والتشخيص الإشعاعي وبرامج التأهيل.",
          ],
          "rtl",
        ),
        seo: {
          title: "تقييم إصابات الملاعب ومناظير المفاصل | مستشفى النخبة هايكير",
          description:
            "تشخيص وعلاج إصابات المفاصل والرياضيين في قسم جراحة العظام.",
        },
      },
      en: {
        name: "Sports Injury & Arthroscopy Assessment",
        shortDescription:
          "Specialist assessment for knee, shoulder, and ligament injuries with conservative or arthroscopic care.",
        description: createRichText(
          [
            "Combines clinical orthopedic evaluation, diagnostic imaging, and guided post-injury rehabilitation planning.",
          ],
          "ltr",
        ),
        seo: {
          title:
            "Sports Injury & Arthroscopy Assessment | Hi-Care Elite Hospital",
          description:
            "Targeted assessment and treatment for sports and joint injuries at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        department: departmentIds.orthopedics,
        isFeatured: true,
      },
    },
    {
      slug: "rapid-emergency-triage",
      ar: {
        name: "الفرز الطبي السريع واستقرار الحالات الطارئة",
        shortDescription:
          "تقييم فوري على مدار 24 ساعة للحالات الحادة وتحديد أولوية التدخل الطبي المباشر.",
        description: createRichText(
          [
            "نظام فرز سريري سريع يضمن أولوية التدخل للحالات الحرجة وتوجيه كل مريض للمسار العلاجي الملائم.",
          ],
          "rtl",
        ),
        seo: {
          title: "الفرز الطبي السريع والطوارئ | مستشفى النخبة هايكير",
          description:
            "استقبال وفرز طبي فوري للحالات الطارئة على مدار 24 ساعة.",
        },
      },
      en: {
        name: "24/7 Rapid Emergency Triage & Stabilization",
        shortDescription:
          "Immediate clinical triage around the clock to prioritize and stabilize acute emergencies.",
        description: createRichText(
          [
            "Structured rapid triage ensures urgent cases receive immediate resuscitation and specialist routing.",
          ],
          "ltr",
        ),
        seo: {
          title:
            "Rapid Emergency Triage & Stabilization | Hi-Care Elite Hospital",
          description:
            "Around-the-clock emergency triage and acute stabilization at Hi-Care Elite Hospital.",
        },
      },
      shared: {
        department: departmentIds["emergency-critical-care"],
        isFeatured: false,
      },
    },
  ];

  for (const item of servicesInput) {
    const existingId = await findIdBySlug(payload, "services", item.slug);
    let docId: number;

    if (existingId !== null) {
      docId = existingId;
      await payload.update({
        collection: "services",
        id: docId,
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          slug: item.slug,
          _status: "published",
        },
      });
    } else {
      const created = await payload.create({
        collection: "services",
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          slug: item.slug,
          _status: "published",
        },
      });
      docId = created.id;
    }

    await payload.update({
      collection: "services",
      id: docId,
      locale: "en",
      overrideAccess: true,
      data: {
        ...item.en,
        _status: "published",
      },
    });
  }
}

async function seedArticles(
  payload: Payload,
  departmentIds: Record<string, number>,
  doctorIds: Record<string, number>,
) {
  const articlesInput = [
    {
      slug: "preventive-heart-checkup-guide",
      ar: {
        title: "دليلك المبسط للفحص الدوري لصحة القلب",
        excerpt:
          "متى تحتاج إلى إجراء فحص قلب وقائي وما الفحوصات الأساسية التي ينصح بها أطباء القلب؟",
        content: createRichText(
          [
            "يساعد الفحص الدوري لضغط الدم ومستويات الدهون وتخطيط القلب في اكتشاف عوامل الخطورة مبكراً قبل ظهور الأعراض.",
            "ينصح الأطباء بمراجعة استشاري القلب عند وجود تاريخ عائلي أو إجهاد متكرر أو ألم في الصدر أثناء المجهود.",
          ],
          "rtl",
        ),
        seo: {
          title: "دليل الفحص الدوري لصحة القلب | مستشفى النخبة هايكير",
          description:
            "نصائح طبية حول الفحص الوقائي لصحة القلب ومؤشرات مراجعة الاستشاري.",
        },
      },
      en: {
        title: "Your Practical Guide to Preventive Heart Screening",
        excerpt:
          "When should you schedule a preventive cardiac checkup and which baseline screenings do cardiologists recommend?",
        content: createRichText(
          [
            "Routine monitoring of blood pressure, lipid levels, and baseline ECG helps identify cardiovascular risk factors early.",
            "Consult a cardiologist promptly if you experience exertional chest discomfort, shortness of breath, or have a family history of heart disease.",
          ],
          "ltr",
        ),
        seo: {
          title:
            "Guide to Preventive Heart Screening | Hi-Care Elite Hospital",
          description:
            "Evidence-based medical guidance on preventive heart checkups and early warning signs.",
        },
      },
      shared: {
        publishedAt: "2026-11-15T09:00:00.000Z",
        category: "health-tips" as const,
        relatedDepartment: departmentIds.cardiology,
        authorDoctor: doctorIds["dr-ahmed-elmansouri"],
      },
    },
    {
      slug: "child-fever-when-to-seek-care",
      ar: {
        title: "ارتفاع حرارة الطفل: متى يكفي المتابعة ومتى تراجع الطوارئ؟",
        excerpt:
          "إرشادات عملية للوالدين للتعامل الهادئ مع ارتفاع الحرارة وتمييز العلامات التي تستدعي تقييماً طبياً فورياً.",
        content: createRichText(
          [
            "تُعد الحرارة استجابة طبيعية من الجسم لمقاومة العدوى، وتبقى الحالة العامة للطفل ونشاطه وشربه للسوائل مؤشرات مهمة للتقييم.",
            "يُرجى التوجه لقسم الطوارئ فوراً إذا كان عمر الرضيع أقل من ثلاثة أشهر أو ظهرت علامات صعوبة التنفس أو الخمول الشديد.",
          ],
          "rtl",
        ),
        seo: {
          title: "التعامل مع ارتفاع حرارة الطفل | مستشفى النخبة هايكير",
          description:
            "إرشادات طبية للوالدين حول متابعة حرارة الأطفال وعلامات الخطر التي تستوجب الطوارئ.",
        },
      },
      en: {
        title: "Fever in Children: Home Monitoring vs. Urgent Care",
        excerpt:
          "Practical guidance for parents on assessing childhood fever and recognizing red-flag symptoms.",
        content: createRichText(
          [
            "Fever is often a normal immune response; hydration, responsiveness, and breathing comfort are key signs to observe.",
            "Seek immediate emergency evaluation for infants under three months old, difficulty breathing, persistent lethargy, or dehydration.",
          ],
          "ltr",
        ),
        seo: {
          title: "Childhood Fever Guidance | Hi-Care Elite Hospital",
          description:
            "Clear pediatric advice on monitoring fever at home and knowing when to visit the emergency department.",
        },
      },
      shared: {
        publishedAt: "2026-11-25T09:00:00.000Z",
        category: "medical-guide" as const,
        relatedDepartment: departmentIds.pediatrics,
        authorDoctor: doctorIds["dr-sara-alkhatib"],
      },
    },
    {
      slug: "hi-care-specialty-clinics-expansion",
      ar: {
        title: "تحديث خدمات العيادات التخصصية وتوسيع مسارات الاستقبال",
        excerpt:
          "تطوير تجربة طلب المواعيد وتنظيم جداول العيادات التخصصية لتسهيل وصول المرضى للرعاية المناسبة.",
        content: createRichText(
          [
            "يعمل مستشفى النخبة هايكير على تحسين تجربة المريض من خلال تبسيط طلبات حجز المواعيد والاستفسارات عبر الموقع وقنوات الاستقبال المعتمدة.",
            "يُرجى ملاحظة أن البيانات المنشورة حالياً في نسخة التطوير تمثل محتوى تجريبياً لحين استكمال الاعتماد النهائي.",
          ],
          "rtl",
        ),
        seo: {
          title: "تحديث خدمات العيادات التخصصية | مستشفى النخبة هايكير",
          description:
            "أخبار مستشفى النخبة هايكير حول تنظيم العيادات التخصصية وتسهيل طلبات المواعيد.",
        },
      },
      en: {
        title: "Expanding Specialty Clinics and Patient Intake Pathways",
        excerpt:
          "Streamlining appointment requests and clinic coordination to help patients reach the right specialist faster.",
        content: createRichText(
          [
            "Hi-Care Elite Hospital continues to enhance patient access through structured appointment request pathways and clear clinic schedules.",
            "Note: Current development records represent structured demo content pending final hospital content sign-off.",
          ],
          "ltr",
        ),
        seo: {
          title: "Specialty Clinics Expansion | Hi-Care Elite Hospital",
          description:
            "Hospital news on specialty clinic coordination and simplified patient appointment requests.",
        },
      },
      shared: {
        publishedAt: "2026-12-01T09:00:00.000Z",
        category: "hospital-news" as const,
        relatedDepartment: departmentIds.orthopedics,
        authorDoctor: doctorIds["dr-khaled-nassar"],
      },
    },
  ];

  for (const item of articlesInput) {
    const existingId = await findIdBySlug(payload, "articles", item.slug);
    let docId: number;

    if (existingId !== null) {
      docId = existingId;
      await payload.update({
        collection: "articles",
        id: docId,
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          slug: item.slug,
          _status: "published",
        },
      });
    } else {
      const created = await payload.create({
        collection: "articles",
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          slug: item.slug,
          _status: "published",
        },
      });
      docId = created.id;
    }

    await payload.update({
      collection: "articles",
      id: docId,
      locale: "en",
      overrideAccess: true,
      data: {
        ...item.en,
        _status: "published",
      },
    });
  }
}

async function seedFaqs(
  payload: Payload,
  departmentIds: Record<string, number>,
) {
  const faqsInput: Array<{
    ar: { question: string; answer: string };
    en: { question: string; answer: string };
    shared: {
      category: NonNullable<Faq["category"]>;
      relatedDepartment?: number;
      medicallyReviewed: boolean;
      displayOrder: number;
    };
  }> = [
    {
      ar: {
        question: "كيف يمكنني طلب حجز موعد في العيادات الخارجية؟",
        answer:
          "يمكنك إرسال طلب موعد عبر صفحة طلب الحجز باختيار القسم والطبيب والفترة المفضلة، وسيقوم فريق الاستقبال بالتواصل معك هاتفياً أو عبر واتساب لتأكيد الموعد النهائي.",
      },
      en: {
        question: "How can I request an outpatient clinic appointment?",
        answer:
          "You can submit an appointment request through our booking request page by selecting the department, doctor, and preferred time window. Our reception team will follow up by phone or WhatsApp to confirm.",
      },
      shared: {
        category: "appointments",
        medicallyReviewed: false,
        displayOrder: 1,
      },
    },
    {
      ar: {
        question: "هل مواعيد الأطباء المعروضة على الموقع تعني تأكيد الحجز الفوري؟",
        answer:
          "المواعيد المعروضة على الموقع هي مواعيد معلوماتية لأيام وساعات العيادة، ويتم تأكيد الموعد النهائي للمريض خارج الموقع عبر فريق الاستقبال.",
      },
      en: {
        question: "Are doctor schedules shown online for instant live booking?",
        answer:
          "Displayed clinic hours are informational. Final appointment confirmation is handled directly by our reception team after reviewing your request.",
      },
      shared: {
        category: "general",
        medicallyReviewed: false,
        displayOrder: 2,
      },
    },
    {
      ar: {
        question: "ما ساعات عمل قسم الطوارئ وكيف أصل إليه في الحالات الحرجة؟",
        answer:
          "يعمل قسم الطوارئ والرعاية الحرجة على مدار 24 ساعة يومياً في الفرع الرئيسي. في الحالات العاجلة يُرجى التوجه مباشرة إلى مدخل الطوارئ أو الاتصال برقم الطوارئ المعتمد.",
      },
      en: {
        question:
          "What are the Emergency Department hours and how should urgent cases proceed?",
        answer:
          "Our Emergency & Critical Care Department operates 24/7 at the Main Branch. For urgent situations, proceed directly to the Emergency Entrance or call our designated emergency number.",
      },
      shared: {
        category: "emergency",
        relatedDepartment: departmentIds["emergency-critical-care"],
        medicallyReviewed: true,
        displayOrder: 3,
      },
    },
    {
      ar: {
        question: "هل يحتاج فحص الإيكو في قسم القلب إلى تجهيز مسبق؟",
        answer:
          "لا يتطلب فحص الإيكو العادي عبر الصدر صياماً في معظم الحالات، ويُفضّل إحضار التقارير والأدوية السابقة عند الحضور للاستشارة.",
      },
      en: {
        question:
          "Does a standard echocardiogram in Cardiology require special preparation?",
        answer:
          "A standard transthoracic echocardiogram generally requires no fasting. Please bring any previous cardiac reports and your current medication list.",
      },
      shared: {
        category: "departments",
        relatedDepartment: departmentIds.cardiology,
        medicallyReviewed: true,
        displayOrder: 4,
      },
    },
  ];

  for (const item of faqsInput) {
    const existing = await payload.find({
      collection: "faqs",
      where: { question: { equals: item.ar.question } },
      limit: 1,
      locale: "ar",
      overrideAccess: true,
    });

    let faqId: number;
    if (existing.docs.length > 0) {
      faqId = existing.docs[0].id;
      await payload.update({
        collection: "faqs",
        id: faqId,
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          _status: "published",
        },
      });
    } else {
      const created = await payload.create({
        collection: "faqs",
        locale: "ar",
        overrideAccess: true,
        data: {
          ...item.ar,
          ...item.shared,
          _status: "published",
        },
      });
      faqId = created.id;
    }

    await payload.update({
      collection: "faqs",
      id: faqId,
      locale: "en",
      overrideAccess: true,
      data: {
        ...item.en,
        _status: "published",
      },
    });
  }
}

async function seedGlobals(payload: Payload) {
  await payload.updateGlobal({
    slug: "site-settings",
    locale: "ar",
    overrideAccess: true,
    data: {
      hospitalName: "مستشفى النخبة هايكير",
      tagline: "رعاية طبية متخصصة بمعايير إنسانية متقدمة",
      aboutSummary:
        "مستشفى متكامل يضم أقساماً تخصصية وكوادر استشارية وخدمة طوارئ على مدار الساعة (بيانات تجريبية لحين اعتماد الملف التعريفي الرسمي).",
      aboutContent: createRichText(
        [
          "يقدّم مستشفى النخبة هايكير خدمات تشخيصية وعلاجية متكاملة عبر تخصصات طبية رئيسية، مع التزام واضح بسلامة المرضى وجودة التواصل.",
          "ملاحظة: جميع أرقام التواصل والعناوين الحالية أرقام تجريبية (Demo) لحين توثيق القنوات الرسمية من الإدارة.",
        ],
        "rtl",
      ),
      mission:
        "تقديم رعاية طبية آمنة وموثوقة ترتكز على الكفاءة السريرية وسرعة الاستجابة واحترام المريض وأسرته.",
      vision:
        "أن نكون الوجهة الطبية الأولى للرعاية التخصصية والطوارئ في المنطقة عبر التميز الطبي والتطوير المستمر.",
      values: [
        {
          title: "سلامة المريض أولاً",
          description:
            "الالتزام الصارم ببروتوكولات الجودة ومكافحة العدوى في جميع المسارات السريرية.",
        },
        {
          title: "الوضوح والشفافية",
          description:
            "تواصل طبي وإداري واضح يضع المريض على دراية كاملة بخطوات الرعاية.",
        },
        {
          title: "الاستجابة السريعة",
          description:
            "جاهزية مستمرة في الطوارئ وتنسيق فعّال لطلبات المواعيد والاستفسارات.",
        },
      ],
      mainPhone: "+20-000-000-0100",
      whatsappAppointments: "+20-000-000-0101",
      whatsappInquiries: "+20-000-000-0102",
      emergencyPhone: "+20-000-000-0911",
      channelsVerified: false,
      email: "info@hicare-hospital.example",
      address:
        "شارع الرعاية الطبية الرئيسي، حي النخبة (عنوان تجريبي لحين اعتماد العنوان الرسمي)",
      workingHours:
        "العيادات الخارجية: السبت – الخميس 9:00 ص – 9:00 م | الطوارئ: 24/7",
      emergencyInstructions:
        "في الحالات الحرجة والمهددة للحياة، يُرجى التوجه فوراً إلى مدخل الطوارئ بالفرع الرئيسي أو الاتصال بخط الطوارئ الساخن (محتوى تجريبي لحين اعتماد الإدارة الطبية).",
      emergencyMapUrl: "https://maps.google.com/?q=Hi-Care+Hospital+Emergency",
      seo: {
        title: "مستشفى النخبة هايكير | رعاية طبية متخصصة وطوارئ 24/7",
        description:
          "تعرف على أقسام وأطباء وخدمات مستشفى النخبة هايكير واطلب موعدك بسهولة.",
      },
    },
  });

  await payload.updateGlobal({
    slug: "site-settings",
    locale: "en",
    overrideAccess: true,
    data: {
      hospitalName: "Hi-Care Elite Hospital",
      tagline: "Specialized Medical Care with Compassionate Precision",
      aboutSummary:
        "An integrated hospital offering specialized departments, consultant physicians, and 24/7 emergency care (Demo data pending official verification).",
      aboutContent: createRichText(
        [
          "Hi-Care Elite Hospital delivers comprehensive diagnostic and clinical care across key medical specialties with a focus on patient safety.",
          "Note: All phone numbers and addresses currently seeded are demo placeholders pending official channel verification.",
        ],
        "ltr",
      ),
      mission:
        "Deliver safe, evidence-based healthcare anchored in clinical excellence, responsiveness, and patient dignity.",
      vision:
        "To be the region's trusted medical center for specialized care and 24/7 emergency response.",
      values: [
        {
          title: "Patient Safety First",
          description:
            "Strict adherence to clinical governance and infection prevention standards.",
        },
        {
          title: "Clarity & Trust",
          description:
            "Transparent medical and administrative communication at every step.",
        },
        {
          title: "Rapid Response",
          description:
            "Around-the-clock emergency readiness and attentive appointment coordination.",
        },
      ],
      address:
        "Main Medical Care Avenue, Elite District (Demo placeholder pending official address verification)",
      workingHours:
        "Outpatient Clinics: Sat–Thu 9:00 AM – 9:00 PM | Emergency: 24/7",
      emergencyInstructions:
        "For life-threatening emergencies, proceed immediately to the Main Branch Emergency Entrance or call our emergency hotline (Demo placeholder pending medical review).",
      seo: {
        title: "Hi-Care Elite Hospital | Specialized Care & 24/7 Emergency",
        description:
          "Explore medical departments, consultant doctors, services, and appointment requests at Hi-Care Elite Hospital.",
      },
    },
  });

  const headerLinksData = [
    { href: "/", ar: "الرئيسية", en: "Home" },
    { href: "/about", ar: "عن المستشفى", en: "About" },
    { href: "/departments", ar: "الأقسام", en: "Departments" },
    { href: "/doctors", ar: "الأطباء", en: "Doctors" },
    { href: "/services", ar: "الخدمات", en: "Services" },
    { href: "/articles", ar: "المقالات", en: "Articles" },
    { href: "/emergency", ar: "الطوارئ", en: "Emergency" },
    { href: "/contact", ar: "تواصل معنا", en: "Contact" },
  ];

  const footerLinksData = [
    { href: "/about", ar: "عن المستشفى", en: "About Us" },
    { href: "/departments", ar: "الأقسام الطبية", en: "Departments" },
    { href: "/doctors", ar: "فريق الأطباء", en: "Our Doctors" },
    { href: "/faqs", ar: "الأسئلة الشائعة", en: "FAQs" },
    { href: "/booking", ar: "طلب موعد", en: "Request Appointment" },
    { href: "/emergency", ar: "الطوارئ 24/7", en: "24/7 Emergency" },
    { href: "/privacy", ar: "سياسة الخصوصية", en: "Privacy Policy" },
  ];

  const navAr = await payload.updateGlobal({
    slug: "navigation",
    locale: "ar",
    overrideAccess: true,
    data: {
      headerLinks: headerLinksData.map((link) => ({
        label: link.ar,
        href: link.href,
      })),
      footerLinks: footerLinksData.map((link) => ({
        label: link.ar,
        href: link.href,
      })),
    },
  });

  await payload.updateGlobal({
    slug: "navigation",
    locale: "en",
    overrideAccess: true,
    data: {
      headerLinks: (navAr.headerLinks ?? []).map((item, idx) => ({
        id: item.id ?? undefined,
        href: item.href,
        label: headerLinksData[idx]?.en ?? item.label,
      })),
      footerLinks: (navAr.footerLinks ?? []).map((item, idx) => ({
        id: item.id ?? undefined,
        href: item.href,
        label: footerLinksData[idx]?.en ?? item.label,
      })),
    },
  });

  await payload.updateGlobal({
    slug: "home-page",
    locale: "ar",
    overrideAccess: true,
    data: {
      heroTitle: "رعاية طبية تخصصية تثق بها لك ولأسرتك",
      heroSubtitle:
        "نخبة من الاستشاريين في القلب والأطفال والعظام مع قسم طوارئ جاهز على مدار 24 ساعة.",
      heroCtaLabel: "اطلب موعداً الآن",
      emergencyBannerTitle: "خدمة الطوارئ والرعاية الحرجة 24/7",
      emergencyBannerText:
        "استقبال فوري للحالات الطارئة في الفرع الرئيسي مع فريق فرز واستجابة سريعة على مدار الساعة.",
      aboutSectionTitle: "عن مستشفى النخبة هايكير",
      aboutSectionBody:
        "نجمع بين الخبرة الطبية الاستشارية، التجهيزات التشخيصية الحديثة، وتجربة المريض الميسّرة في بيئة علاجية آمنة.",
      seo: {
        title: "الرئيسية | مستشفى النخبة هايكير",
        description:
          "مستشفى النخبة هايكير — أقسام طبية متخصصة، استشاريون معتمدون، وطوارئ على مدار 24 ساعة.",
      },
    },
  });

  await payload.updateGlobal({
    slug: "home-page",
    locale: "en",
    overrideAccess: true,
    data: {
      heroTitle: "Trusted Specialized Care for You and Your Family",
      heroSubtitle:
        "Experienced consultants across Cardiology, Pediatrics, and Orthopedics backed by a 24/7 Emergency Department.",
      heroCtaLabel: "Request an Appointment",
      emergencyBannerTitle: "24/7 Emergency & Critical Care",
      emergencyBannerText:
        "Immediate clinical triage and acute care response available around the clock at our Main Branch.",
      aboutSectionTitle: "About Hi-Care Elite Hospital",
      aboutSectionBody:
        "We combine consultant-led medical care, modern diagnostic capabilities, and attentive patient support in a safe clinical environment.",
      seo: {
        title: "Home | Hi-Care Elite Hospital",
        description:
          "Hi-Care Elite Hospital — specialized departments, consultant doctors, and 24/7 emergency care.",
      },
    },
  });

  await payload.updateGlobal({
    slug: "legal-pages",
    locale: "ar",
    overrideAccess: true,
    data: {
      privacyTitle: "سياسة الخصوصية وحماية البيانات (مسودة تجريبية)",
      privacyUpdatedAt: "2026-12-10T00:00:00.000Z",
      privacyApproved: false,
      privacyContent: createRichText(
        [
          "تحترم إدارة مستشفى النخبة هايكير خصوصية زوار الموقع وتستخدم بيانات نماذج طلب المواعيد والاستفسارات فقط لغرض التواصل والتنسيق من قِبل فريق الاستقبال.",
          "ملاحظة: هذا النص مسودة أولية (Demo) بانتظار المراجعة القانونية والاعتماد الرسمي قبل الإطلاق الإنتاجي.",
        ],
        "rtl",
      ),
      termsTitle: "شروط استخدام الموقع (مسودة تجريبية)",
      termsContent: createRichText(
        [
          "المحتوى الطبي المنشور على هذا الموقع مخصص للتوعية العامة ولا يغني عن الاستشارة الطبية المباشرة أو التوجه للطوارئ عند اللزوم.",
          "مواعيد الأطباء المعروضة معلوماتية ويتم تأكيد الحجز الفعلي عبر فريق الاستقبال.",
        ],
        "rtl",
      ),
      seo: {
        title: "سياسة الخصوصية والشروط | مستشفى النخبة هايكير",
        description:
          "سياسة الخصوصية وشروط استخدام الموقع الإلكتروني لمستشفى النخبة هايكير.",
      },
    },
  });

  await payload.updateGlobal({
    slug: "legal-pages",
    locale: "en",
    overrideAccess: true,
    data: {
      privacyTitle: "Privacy Policy & Data Protection (Draft Placeholder)",
      privacyContent: createRichText(
        [
          "Hi-Care Elite Hospital respects visitor privacy and uses appointment/inquiry form submissions solely to coordinate follow-up by our reception team.",
          "Note: This text is a demo placeholder pending formal legal review and approval prior to production launch.",
        ],
        "ltr",
      ),
      termsTitle: "Terms of Website Use (Draft Placeholder)",
      termsContent: createRichText(
        [
          "Medical articles and department information published on this site are for general educational purposes and do not replace direct medical evaluation or emergency care.",
          "Displayed doctor schedules are informational; final appointments are confirmed by reception.",
        ],
        "ltr",
      ),
      seo: {
        title: "Privacy Policy & Terms | Hi-Care Elite Hospital",
        description:
          "Privacy policy and website terms of use for Hi-Care Elite Hospital.",
      },
    },
  });
}

async function runSeed() {
  const payload = await getPayload({ config });

  try {
    console.log("Seeding Hi-Care Hospital bilingual content...");
    const branchIds = await seedBranches(payload);
    const departmentIds = await seedDepartments(payload);
    const doctorIds = await seedDoctors(payload, departmentIds, branchIds);
    await seedServices(payload, departmentIds);
    await seedArticles(payload, departmentIds, doctorIds);
    await seedFaqs(payload, departmentIds);
    await seedGlobals(payload);
    console.log("Seed completed successfully.");
  } finally {
    await payload.destroy();
  }
}

await runSeed();
