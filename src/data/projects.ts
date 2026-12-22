import { projectChapters, type Chapter } from "@/data/chapters";

export type ProjectRole = {
  title: string;
  description: string;
  points: string[];
  icon: "customer" | "manager" | "student" | "teacher" | "admin";
};

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectStep = {
  title: string;
  description: string;
};

export type GalleryItem = {
  src: string;
  alt: string;
  caption: string;
  orientation?: "wide" | "tall";
};

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  idea: string;
  summary: string;
  accent: "emerald" | "indigo";
  cover: { src: string; alt: string };
  problem: string;
  solution: string;
  features: ProjectFeature[];
  steps: ProjectStep[];
  roles: ProjectRole[];
  example: { title: string; text: string };
  suitableFor: string[];
  whatYouGet: string[];
  gallery: GalleryItem[];
  video: {
    title: string;
    description: string;
    poster: string;
    url: string | null;
  };
  demoUrl: string | null;
  whatsappMessage: string;
  relatedSlug: string;
};

export const projectChaptersList: Chapter[] = projectChapters;

const sharedWhatYouGet = [
  "المشروع كامل وشغال",
  "شرح كامل للمشروع وخطوات تشغيله",
  "تقسيم المشروع وتقسيم الشرح",
  "شرح طريقة تقديم المشروع والمناقشة",
  "تعديلات واقتراحات لحد ما نخلص",
  "تسليم المشروع كامل والمتابعة لحد المناقشة",
];

export const projects: Project[] = [
  {
    slug: "college-student-care",
    title: "نظام لرعاية طلاب الكليات والمعاهد التكنولوجية",
    shortTitle: "نظام رعاية طلاب الكلية",
    category: "نظام إدارة كلية",
    tagline:
      "نظام واحد لإدارة الطلاب والدكاترة والمواد والأبحاث والأسئلة والإشعارات.",
    idea: "الفكرة إن الكلية أو المعهد يكون عندهم نظام واحد بدل الملفات ومجموعات الواتساب: الطالب يدخل يشوف مواده ومحاضراته ويرفع أبحاثه، والمدرس يتابع المحاضرات والأبحاث وطلابه، والمدير يدير كل حاجة من مكان واحد. وكل دور بيدخل يشوف اللي يخصه بس.",
    summary:
      "نظام بيساعد الكلية أو المعهد يدير الطلاب والدكاترة والمواد والمحاضرات والأبحاث والأسئلة والإشعارات، بثلاثة أدوار: طالب، مدرس، ومدير.",
    accent: "indigo",
    cover: {
      src: "/images/projects/project-1/login.png",
      alt: "صورة توضيحية للوحة إدارة نظام رعاية طلاب الكلية",
    },
    problem:
      "لما بيانات الكلية بتكون موزعة بين ملفات ومجموعات واتساب، الطالب بيدوّر على محاضرته، والدكتور بيضيع وقت في تجميع الأبحاث، والإدارة مش شايفة صورة كاملة عن اللي بيحصل.",
    solution:
      "النظام بيجمع كل حاجة في مكان واحد. كل دور بيدخل يشوف اللي يخصه بس: الطالب مواده وأبحاثه، المدرس طلابه وأبحاثهم، والمدير كل البيانات والإشعارات والأسئلة.",
    features: [
      {
        title: "إدارة الطلاب والدكاترة",
        description:
          "بيانات الطلاب والمدرسين والمواد في مكان واحد، مع إمكانية الإضافة والتعديل من صفحة المدير.",
      },
      {
        title: "المواد والمحاضرات",
        description:
          "كل مادة ليها صفحتها ومحاضراتها وملفاتها، والطالب بيلاقي اللي يحتاجه بسهولة.",
      },
      {
        title: "الأبحاث والتكليفات",
        description:
          "الطالب بيرفع بحثه من صفحته، والمدرس بيتابعه ويشوف أبحاث الطلاب اللي تحت إشرافه.",
      },
      {
        title: "الأسئلة والردود",
        description:
          "الطالب بيسأل، والإدارة أو المدرس بيرد، والرد بيظهر لصاحب السؤال بوضوح.",
      },
      {
        title: "الإشعارات",
        description:
          "إشعارات توصل للمستخدمين بأي جديد يخص المواد أو الأبحاث أو الأسئلة.",
      },
      {
        title: "إعدادات لكل دور",
        description: "كل مستخدم عنده صفحة إعدادات يعدّل منها بياناته الشخصية.",
      },
    ],
    steps: [
      {
        title: "سجّل الدخول",
        description: "كل دور بيدخل ببياناته: طالب، مدرس، أو مدير النظام.",
      },
      {
        title: "الطالب يتابع دراسته",
        description:
          "يشوف مواده ومحاضراته، يرفع بحثه، ويتابع ردود الإدارة على أسئلته.",
      },
      {
        title: "المدرس يتابع طلابه",
        description:
          "يرفع المحاضرات، يشوف الأبحاث، ويتابع الطلاب اللي تحت إشرافه.",
      },
      {
        title: "المدير يدير الكلية",
        description:
          "يشوف كل المواد والطلاب والدكاترة والأبحاث والأسئلة والإشعارات.",
      },
      {
        title: "كل دور يظبط بياناته",
        description: "من صفحة الإعدادات، كل مستخدم بيعدّل بياناته الشخصية.",
      },
    ],
    roles: [
      {
        title: "الطالب",
        description: "بيتابع مواده ومحاضراته وأبحاثه من مكان واحد.",
        points: [
          "يشوف المواد والمحاضرات",
          "يرفع أبحاثه",
          "يشوف الردود على أسئلته",
          "يعدّل بياناته من الإعدادات",
        ],
        icon: "student",
      },
      {
        title: "المدرس",
        description: "بيتابع المحاضرات والأبحاث والطلاب اللي تحت إشرافه.",
        points: [
          "يرفع المحاضرات",
          "يتابع الأبحاث",
          "يشوف طلابه",
          "يرد على أسئلتهم",
        ],
        icon: "teacher",
      },
      {
        title: "المدير",
        description: "بيشوف الصورة الكاملة ويدير كل بيانات النظام.",
        points: [
          "يدير الطلاب والدكاترة",
          "يدير المواد والمحاضرات",
          "يشوف كل الأبحاث والأسئلة",
          "يدير الإشعارات",
        ],
        icon: "admin",
      },
    ],
    example: {
      title: "مثال بسيط",
      text: "طالب رفع بحث مادة معينة من صفحته. المدرس المسؤول شاف البحث من قائمة الأبحاث ورد عليه. المدير ظهر له إشعار بالبحث الجديد، وفي نفس الوقت الطالب شاف رد الإدارة على سؤاله القديم. كل ده من غير ما حد يبعت ملف على واتساب.",
    },
    suitableFor: [
      "طلاب نظم المعلومات",
      "طلاب الحاسبات",
      "طلاب الكليات والمعاهد التكنولوجية",
      "أي كلية أو معهد محتاج نظام لإدارة الطلاب والمواد",
    ],
    whatYouGet: sharedWhatYouGet,
    gallery: [
      {
        src: "/images/projects/project-1/login.png",
        alt: "صفحة تسجيل الدخول لنظام الكلية",
        caption: "تسجيل الدخول",
      },
      {
        src: "/images/projects/project-1/student_dashboard.png",
        alt: "صفحة الطالب ومواده ومحاضراته",
        caption: "صفحة الطالب",
      },
      {
        src: "/images/projects/project-1/admin_dashboard.png",
        alt: "لوحة المدير في نظام رعاية طلاب الكلية",
        caption: "لوحة المدير",
      },
      {
        src: "/images/projects/project-1/teacher_dashboard.png",
        alt: "صفحة المدرس ورفع المحاضرات ومتابعة الأبحاث",
        caption: "صفحة المدرس",
      },
      {
        src: "/images/projects/project-1/login-mobile.png",
        alt: "نسخة الموبايل من صفحة الطالب",
        caption: "نسخة الموبايل",
        orientation: "tall",
      },
    ],
    video: {
      title: "فيديو تجربة النظام",
      description:
        "فيديو قصير يوضح تجربة الطالب والمدرس والمدير، وكل دور بيشوف إيه في النظام.",
      poster: "/images/projects/project-1/video-poster.svg",
      url: null,
    },
    demoUrl: null,
    whatsappMessage:
      "السلام عليكم، عايز مشروع تخرج شبه نظام رعاية طلاب الكليات. ممكن نتفق على التفاصيل؟",
    relatedSlug: "clean-energy-store",
  },
  {
    slug: "clean-energy-store",
    title: "نظام لبيع أجهزة الطاقة النظيفة",
    shortTitle: "متجر الطاقة النظيفة",
    category: "متجر إلكتروني",
    tagline: "متجر إلكتروني بسيط لعرض وبيع أجهزة الطاقة النظيفة.",
    idea: "الفكرة إن العميل يفتح المتجر من الكمبيوتر، يشوف أجهزة الطاقة النظيفة بصورها وأسعارها، يبحث عن اللي محتاجه، يضيفه للسلة، ويكمّل الشراء في خطوات بسيطة. وفي نفس الوقت المدير عنده صفحة خاصة يضيف منها المنتجات ويعدّلها ويمسحها، فالمتجر يفضل محدّث من غير ما يحتاج مبرمج.",
    summary:
      "متجر إلكتروني بيعرض أجهزة الطاقة النظيفة، ويسمح للعميل يبحث ويضيف للسلة ويشتري، وللمدير يدير المنتجات من صفحة خاصة.",
    accent: "emerald",
    cover: {
      src: "/images/projects/project-2/login.png",
      alt: "صورة توضيحية لصفحة منتجات متجر أجهزة الطاقة النظيفة",
    },
    problem:
      "اللي بيبيع أجهزة الطاقة النظيفة غالبًا بيعرض منتجاته على صفحات السوشيال ميديا، فبيصعب على العميل إنه يلاقي المنتج أو يعرف السعر، وبتحصل أخطاء في الطلبات.",
    solution:
      "المشروع بيحوّل البيع لصفحة منظمة: العميل يشوف المنتجات ويبحث ويضيف للسلة ويكمّل الشراء بسهولة، والمدير يضيف المنتجات ويعدّلها من مكان واحد.",
    features: [
      {
        title: "عرض المنتجات",
        description:
          "صفحة واضحة لكل الأجهزة، فيها الصورة والاسم والسعر، وكل منتج ليه زر إضافة للسلة.",
      },
      {
        title: "بحث سريع",
        description:
          "العميل يكتب اسم المنتج اللي بيدور عليه، والنتيجة تظهر فورًا من غير ما يتنقل بين الصفحات.",
      },
      {
        title: "عربة تسوق",
        description:
          "المنتجات اللي اختارها العميل بتتجمع في السلة، ويقدر يزوّد الكمية أو يقلّلها أو يمسح أي منتج.",
      },
      {
        title: "إتمام الشراء",
        description:
          "بعد ما يخلص اختيار المنتجات، بيكمّل عملية الشراء بخطوات بسيطة وواضحة.",
      },
      {
        title: "صفحة المدير",
        description:
          "المدير يقدر يضيف منتج جديد، يعدّل بياناته أو سعره، أو يمسحه من المتجر.",
      },
      {
        title: "تسجيل الدخول",
        description:
          "صفحة دخول بسيطة للعميل وللمدير، وكل واحد بيشوف الصفحات اللي تخصه.",
      },
    ],
    steps: [
      {
        title: "افتح المتجر",
        description: "هتلاقي صفحة المنتجات مرتبة، وكل جهاز بصورته وسعره.",
      },
      {
        title: "ابحث عن اللي محتاجه",
        description:
          "اكتب اسم الجهاز في مربع البحث، واختار من النتائج اللي ظهرت.",
      },
      {
        title: "أضفه للسلة",
        description: "دوس على زر الإضافة، وروح لعربة التسوق عشان تراجع طلبك.",
      },
      {
        title: "ظبط الكمية",
        description: "زوّد أو قلّل عدد أي منتج، أو امسح اللي مش محتاجه.",
      },
      {
        title: "أكمل الشراء",
        description:
          "راجع طلبك، وكمّل الشراء. والمدير من صفحته بيضيف المنتجات الجديدة.",
      },
    ],
    roles: [
      {
        title: "العميل",
        description: "بيدور على الأجهزة، ويجهّز طلبه قبل الشراء.",
        points: [
          "يشوف المنتجات",
          "يبحث عن منتج",
          "يضيف ويعدّل في السلة",
          "يكمّل الشراء",
        ],
        icon: "customer",
      },
      {
        title: "المدير",
        description: "بيدير كل المنتجات الموجودة في المتجر.",
        points: [
          "يضيف منتج جديد",
          "يعدّل بيانات المنتج",
          "يمسح منتج",
          "يتابع كل المنتجات",
        ],
        icon: "manager",
      },
    ],
    example: {
      title: "مثال بسيط",
      text: "عميل بيدور على شاحن يعمل بالطاقة الشمسية. كتب اسمه في البحث، ظهر المنتج، أضافه للسلة، عدّل الكمية لاتنين، وكمّل الشراء في دقيقة. وفي نفس الوقت المدير كان بيضيف جهاز جديد ظهر للعملاء على طول.",
    },
    suitableFor: [
      "طلاب نظم المعلومات",
      "طلاب الحاسبات",
      "طلاب إدارة الأعمال والتجارة",
      "أي كلية عايزة مشروع تخرج لمتجر إلكتروني بسيط",
    ],
    whatYouGet: sharedWhatYouGet,
    gallery: [
      {
        src: "/images/projects/project-2/login.png",
        alt: "صفحة تسجيل الدخول للمتجر",
        caption: "تسجيل الدخول",
      },
      {
        src: "/images/projects/project-2/user-products.png",
        alt: "صفحة عرض المنتجات والبحث في متجر الطاقة النظيفة",
        caption: "صفحة المنتجات والبحث",
      },
      {
        src: "/images/projects/project-2/buy-products.png",
        alt: "عربة التسوق وتعديل الكميات في متجر الطاقة النظيفة",
        caption: "عربة التسوق وتعديل الكمية",
      },
      {
        src: "/images/projects/project-2/admin-product.png",
        alt: "صفحة المدير لإدارة المنتجات",
        caption: "إدارة المنتجات للمدير",
      },
      {
        src: "/images/projects/project-2/order-management.png",
        alt: "صفحة المدير لإدارة الاوردرات",
        caption: "إدارة الاوردرات للمدير",
      },
      {
        src: "/images/projects/project-2/mobile.png",
        alt: "نسخة الموبايل من صفحة المنتجات",
        caption: "نسخة الموبايل",
        orientation: "tall",
      },
    ],
    video: {
      title: "فيديو تجربة المتجر",
      description:
        "فيديو قصير يوضح تجربة العميل من البحث لحد الشراء، وتجربة المدير في إضافة المنتجات.",
      poster: "/images/projects/project-2/video-poster.svg",
      url: null,
    },
    demoUrl: null,
    whatsappMessage:
      "السلام عليكم، عايز مشروع تخرج شبه متجر بيع أجهزة الطاقة النظيفة. ممكن نتفق على التفاصيل؟",
    relatedSlug: "college-student-care",
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProject(project: Project) {
  return (
    projects.find((item) => item.slug === project.relatedSlug) ?? projects[0]
  );
}
