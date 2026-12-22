export type Chapter = {
  number: number;
  title: string;
  summary: string;
  contents: string[];
  paymentPercentage: number;
  icon: "intro" | "diagrams" | "database" | "code" | "conclusion";
};

/**
 * فصول مشروع التخرج الخمسة — نفس الترتيب لكل المشاريع.
 * نسب الدفع مرتبطة بترتيب الفصول: 15 / 15 / 20 / 40 / 10.
 */
export const projectChapters: Chapter[] = [
  {
    number: 1,
    title: "المقدمة وأسباب اختيار المشروع",
    summary: "بداية التوثيق: ليه اخترت الفكرة، وإيه اللي المشروع بيحاول يحققه.",
    contents: [
      "المقدمة",
      "أسباب اختيار المشروع",
      "أهداف المشروع",
      "دراسة الجدوى",
      "مخطط جانت (Gantt Chart)",
    ],
    paymentPercentage: 15,
    icon: "intro",
  },
  {
    number: 2,
    title: "مخططات وتحليل النظام",
    summary: "شرح شكل النظام وطريقة شغله بمخططات واضحة قبل التنفيذ.",
    contents: [
      "مخطط تدفق البيانات (DFD)",
      "مخطط الكيانات والعلاقات (ERD)",
      "مخطط سير العمليات (Flowchart)",
      "مخطط السياق (CD)",
    ],
    paymentPercentage: 15,
    icon: "diagrams",
  },
  {
    number: 3,
    title: "قاعدة البيانات",
    summary: "تصميم الجداول والعلاقات اللي بيحفظ فيها النظام كل البيانات.",
    contents: [
      "تصميم قاعدة البيانات",
      "الجداول والحقول",
      "العلاقات بين الجداول",
      "طريقة حفظ البيانات وربطها",
    ],
    paymentPercentage: 20,
    icon: "database",
  },
  {
    number: 4,
    title: "تنفيذ المشروع بالكامل",
    summary: "الجزء الأكبر: كود المشروع كامل، وشرح طريقة تشغيل كل جزء.",
    contents: [
      "كود المشروع بالكامل",
      "شرح مكونات المشروع",
      "طريقة التشغيل خطوة بخطوة",
      "تجهيز المشروع للتسليم",
    ],
    paymentPercentage: 40,
    icon: "code",
  },
  {
    number: 5,
    title: "النتائج والتوصيات",
    summary: "ختام التوثيق: إيه اللي اتحقق، وإيه اللي ممكن يتطور بعد كده.",
    contents: [
      "المقدمة",
      "الاستنتاجات",
      "الأعمال المستقبلية",
      "التوصيات",
      "الخاتمة",
    ],
    paymentPercentage: 10,
    icon: "conclusion",
  },
];
