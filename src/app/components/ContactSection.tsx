"use client";

import { motion } from "motion/react";
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/data/site";

const messageTemplate = [
  "السلام عليكم، عايز أعمل مشروع تخرج.",
  "اسمي: ...",
  "كليتي / المعهد: ...",
  "فكرة المشروع: ...",
  "عدد أفراد الفريق: ...",
];

export function ContactSection() {
  return (
    <section
      id="contact"
      className="relative scroll-mt-24 overflow-hidden border-y border-slate-200 bg-[#eef2f9] py-20 md:py-28"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#25d366]/10 blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ y: 28, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5"
        >
          <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-[1fr_0.9fr] lg:items-center">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#25d366]/30 bg-[#f0fdf4] px-3.5 py-1.5 text-xs font-semibold text-[#15803d]">
                <MessageCircle size={14} />
                التواصل على واتساب فقط
              </span>
              <h2 className="mt-5 text-3xl font-extrabold leading-[1.4] text-[#0f172a] sm:text-4xl">
                عايز مشروع التخرج بتاعك؟
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-8 text-[#5b6b80] sm:text-base">
                ابعتلي فكرة مشروعك في رسالة واحدة، ونتفق على كل التفاصيل قبل ما
                نبدأ. مش محتاج تفهم برمجة، ومفيش نماذج ولا إيميل — واتساب بس.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#25d366] px-6 py-3.5 text-base font-bold text-[#04240f] transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle size={20} />
                  اطلب مشروعك على واتساب
                </a>
                <span className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-[#f7f9fc] px-4 py-3 text-sm font-semibold text-[#475569]">
                  <Phone size={17} className="text-[#15803d]" />
                  <span dir="ltr">{siteConfig.whatsappDisplay}</span>
                </span>
              </div>

              <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-[#64748b]">
                <ShieldCheck
                  size={16}
                  className="mt-0.5 shrink-0 text-[#15803d]"
                />
                مشروعك هيتعمل مناسب لفكرة مشروعك، ومفيش أي دفع قبل ما تشوف إثبات
                الجزء الأول من الشغل.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-5">
              <p className="text-sm font-bold text-[#0f172a]">
                جاهز تبعت الرسالة؟ استخدم النموذج ده:
              </p>
              <div className="mt-4 space-y-2.5 rounded-xl border border-slate-200 bg-white p-4 text-sm leading-7 text-[#475569]">
                {messageTemplate.map((line) => (
                  <p key={line} className="flex items-start gap-2">
                    <CheckCircle2
                      size={15}
                      className="mt-1.5 shrink-0 text-[#16a34a]"
                    />
                    {line}
                  </p>
                ))}
              </div>
              <p className="mt-4 text-xs leading-6 text-[#64748b]">
                مش لازم تكون الرسالة بالشكل ده بالظبط. المهم توضح فكرتك وعدد
                الفريق، والباقي نتفق عليه.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
