import { ChevronDown } from "lucide-react";
import { SectionHeading } from "@/app/components/SectionHeading";

const faqs = [
  {
    question: "مش فاهم في البرمجة… أقدر أطلب مشروع؟",
    answer:
      "مش لازم تكون فاهم أي حاجة في البرمجة، لأني هشرحلك وأبسطلك كل حاجة خطوة بخطوة. إحنا بنتفق على الفكرة والمطلوب، والباقي عليا.",
  },
  {
    question: "المشروع هيكون زي اللي في المعرض ولا لفكرتي؟",
    answer:
      "المشروع بيتعمل مناسب لفكرة مشروعك من الصفر. المشاريع المعروضة هنا أمثلة منفّذة بالكامل، بتشوف منها شكل الشغل وطريقة التسليم.",
  },
  {
    question: "إيه اللي محتاج أجهزه من ناحيتي؟",
    answer:
      "فكرة المشروع، اسم الكلية أو المعهد، عدد أفراد الفريق، وأي متطلبات أو ملاحظات من الدكتورة. لو عندك صور أو بيانات معينة هنستخدمها.",
  },
  {
    question: "إزاي الدفع بيتم؟",
    answer:
      "مفيش دفع مقدم. المشروع مقسّم 5 فصول. بعرضلك سكرينات من الجزء اللي اتعمل، وبعدها بتدفع جزء من حصتك. وكل فرد بيدفع حصته على 5 مراحل.",
  },
  {
    question: "إيه اللي هاخده بعد التسليم؟",
    answer:
      "المشروع كامل بالكود والملفات، مع إمكانية رفعه أونلاين (اختياري). وبالنسبة للشرح، بعمل فيديو شرح مع ملف PDF مكتوب لكل جزء، بالإضافة إلى ملفات PDF لكل فصل وملف كامل مجمّع للمناقشة، مع شرح طريقة التقديم والمتابعة معاك لحد المناقشة. وطبعًا ممكن نتفق على طريقة الشرح والتسليم المناسبة ليك لو حابب تغيّر الطريقة دي.",
  },
  {
    question: "المدة قد إيه؟",
    answer:
      "المدة بالاتفاق. ممكن أخلص في أسبوع لو الكلية تسمح بالمدة دي، أو أكثر حسب ظروف الكلية ومتطلبات المشروع.",
  },
  {
    question: "المشروع مناسب لأي كلية؟",
    answer:
      "مناسب لطلاب نظم المعلومات والحاسبات، وأي كلية أو معهد محتاج مشروع تخرج عبارة عن موقع أو نظام بسيط.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="الأسئلة"
          title={
            <>
              أسئلة بتتكرر…{" "}
              <span className="text-[#2563eb]">وإجابات واضحة</span>
            </>
          }
          description="لو عندك سؤال مش موجود هنا، ابعتلي على واتساب وهرد عليك بشكل مباشر."
        />

        <div className="mt-10 space-y-3">
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="group rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors open:border-[#2563eb]/35"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-right text-sm font-bold text-[#0f172a] marker:hidden sm:text-base">
                {faq.question}
                <ChevronDown
                  size={19}
                  className="shrink-0 text-[#64748b] transition-transform group-open:rotate-180"
                />
              </summary>
              <p className="border-t border-slate-100 px-5 pb-5 pt-4 text-sm leading-7 text-[#5b6b80]">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
