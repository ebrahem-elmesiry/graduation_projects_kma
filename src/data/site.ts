export const siteConfig = {
  name: "معرض مشاريع التخرج",
  shortName: "مشاريع تخرج",
  tagline: "مشروع تخرجك هيتعمل مناسب لفكرة مشروعك",
  description:
    "معرض لمشاريع تخرج منفّذة بالكامل، بالصور والفيديو وكل التفاصيل. اختر الفكرة، واعرف السعر والمراحل وطريقة الشغل قبل ما تبدأ.",
  /**
   * رقم الواتساب بصيغة دولية بدون علامة +.
   * لتغيير الرقم: عدّل القيمتين هنا فقط.
   */
  whatsappNumber: "201035854559",
  whatsappDisplay: "0103 585 4559",
  portfolioUrl: "https://frontend-portfolio-swart-one.vercel.app/",
} as const;

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${siteConfig.whatsappNumber}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const defaultWhatsappMessage = [
  "السلام عليكم، عايز أعمل مشروع تخرج.",
  "اسمي: ",
  "كليتي / المعهد: ",
  "فكرة المشروع: ",
  "عدد أفراد الفريق: ",
].join("\n\n");
