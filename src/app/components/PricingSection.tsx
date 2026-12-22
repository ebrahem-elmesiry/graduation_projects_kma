"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Banknote,
  CalendarClock,
  Check,
  Clock3,
  Info,
  MessageCircle,
  Users,
  Wallet,
} from "lucide-react";
import { SectionHeading } from "@/app/components/SectionHeading";
import { defaultWhatsappMessage, whatsappLink } from "@/data/site";
import {
  MAX_MEMBERS,
  MIN_MEMBERS,
  PROJECT_TOTAL,
  TEAM_SIZE_OPTIONS,
  clampMembers,
  formatEGP,
  getTeamPricing,
} from "@/lib/graduationPricing";

const included = [
  "تنفيذ المشروع كامل من الصفر",
  "شرح كل جزء وطريقة تشغيله",
  "تقسيم المشروع وتقسيم الشرح",
  "شرح طريقة تقديم المشروع والمناقشة",
  "تعديلات واقتراحات لحد ما نخلص",
  "تسليم كامل ومتابعة لحد المناقشة",
];

const paymentNotes = [
  "مفيش دفع مقدم قبل بدء الشغل.",
  "بعرضلك سكرينات من الجزء اللي اتعمل قبل ما تدفع.",
  "كل فرد بيدفع حصته على 5 مراحل.",
  "مفيش دفع المبلغ كامل من أول مرة.",
];

export function PricingSection() {
  const [membersInput, setMembersInput] = useState("10");
  const members = clampMembers(Number(membersInput) || 10);
  const pricing = getTeamPricing(members);

  const commitInput = () => {
    setMembersInput(String(clampMembers(Number(membersInput) || MIN_MEMBERS)));
  };

  return (
    <section
      id="pricing"
      className="relative scroll-mt-24 border-y border-slate-200 bg-[#eef2f9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="السعر"
          title={
            <>
              سعر واحد لكل المشاريع…{" "}
              <span className="text-[#2563eb]">واضح من البداية</span>
            </>
          }
          description="مفيش أرقام مخفية ولا مفاجآت. السعر للمشروع كامل، ويتقسم على الفريق، والدفع على مراحل بعد ما تشوف إثبات كل جزء."
        />

        <motion.div
          id="calculator"
          initial={{ y: 28, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mt-12 grid scroll-mt-24 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-900/5 lg:grid-cols-[1.08fr_0.92fr]"
        >
          <div className="border-b border-slate-200 p-6 sm:p-8 lg:border-b-0 lg:border-l">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
              <Banknote size={14} />
              سعر المشروع كامل
            </span>

            <p className="mt-4 text-5xl font-extrabold text-[#0f172a] sm:text-6xl">
              {PROJECT_TOTAL.toLocaleString("en-US")}
              <span className="mr-2 text-xl font-bold text-[#64748b]">
                جنيه
              </span>
            </p>
            <p className="mt-3 text-sm leading-7 text-[#5b6b80]">
              يتقسم على عدد أفراد الفريق من {MIN_MEMBERS} لـ {MAX_MEMBERS} فرد.
              <br />
              <span className="font-bold text-[#0f172a]">
                مش {formatEGP(PROJECT_TOTAL)} لكل طالب.
              </span>
            </p>

            <label
              htmlFor="team-members"
              className="mt-6 block text-sm font-semibold text-[#0f172a]"
            >
              عدد أفراد فريقك
            </label>
            <div className="mt-2 flex items-center gap-3">
              <div className="relative flex-1">
                <Users
                  size={19}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#64748b]"
                />
                <input
                  id="team-members"
                  type="number"
                  min={MIN_MEMBERS}
                  max={MAX_MEMBERS}
                  step={1}
                  inputMode="numeric"
                  value={membersInput}
                  onChange={(event) => setMembersInput(event.target.value)}
                  onBlur={commitInput}
                  className="w-full rounded-xl border border-slate-200 bg-[#f7f9fc] py-3.5 pl-4 pr-11 text-lg font-bold text-[#0f172a] outline-none transition-colors focus:border-[#2563eb] focus:bg-white focus:ring-2 focus:ring-[#2563eb]/15"
                />
              </div>
              <span className="text-sm font-medium text-[#64748b]">فرد</span>
            </div>

            <div
              className="mt-4 flex flex-wrap gap-2"
              role="group"
              aria-label="اختيار سريع لعدد الأفراد"
            >
              {TEAM_SIZE_OPTIONS.map((option) => {
                const isActive = option === members;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setMembersInput(String(option))}
                    aria-pressed={isActive}
                    className={`h-10 min-w-12 rounded-xl border px-3 text-sm font-bold transition-colors ${
                      isActive
                        ? "border-[#2563eb] bg-[#2563eb] text-white"
                        : "border-slate-200 bg-white text-[#475569] hover:border-[#2563eb]/50 hover:text-[#1d4ed8]"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-end justify-between gap-3 border-t border-slate-200 pt-6">
              <div>
                <p className="text-sm font-medium text-[#64748b]">
                  كل فرد هيدفع تقريبًا
                </p>
                <p className="mt-1 text-3xl font-extrabold text-[#0f172a] sm:text-4xl">
                  {pricing.memberShare.toLocaleString("en-US")}
                  <span className="mr-2 text-base font-bold text-[#64748b]">
                    جنيه
                  </span>
                </p>
              </div>
              <span className="rounded-full border border-slate-200 bg-[#f7f9fc] px-3 py-1.5 text-xs font-medium text-[#475569]">
                فريق من {pricing.members} أفراد
              </span>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-200">
              <div className="grid grid-cols-[1fr_auto] gap-3 border-b border-slate-200 bg-[#f7f9fc] px-4 py-3 text-xs font-semibold text-[#64748b]">
                <span>المرحلة</span>
                <span>دفعة كل فرد</span>
              </div>
              <div className="divide-y divide-slate-100">
                {pricing.chapters.map((chapter) => (
                  <div
                    key={chapter.chapterNumber}
                    className="grid grid-cols-[1fr_auto] items-center gap-3 px-4 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#0f172a]">
                        {chapter.label}
                      </p>
                      <p className="mt-0.5 text-[11px] text-[#64748b]">
                        بعد ما تشوف إثبات الجزء ومراجعته
                      </p>
                    </div>
                    <span className="text-sm font-extrabold text-[#1d4ed8]">
                      {formatEGP(chapter.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2 rounded-xl bg-[#f0fdf4] p-3.5 text-xs leading-6 text-[#166534]">
              <Check size={16} className="mt-0.5 shrink-0" strokeWidth={3} />
              <span>
                دي حصة كل فرد موزّعة على الفصول الخمسة. مفيش دفع مقدم، وأول دفعة
                بتكون بعد ما تشوف إثبات الجزء الأول.
              </span>
            </p>
          </div>

          <div className="bg-[#f8fafc] p-6 sm:p-8">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#1d4ed8]">
              <Wallet size={18} />
              إيه اللي داخل في السعر؟
            </div>
            <h3 className="mt-3 text-2xl font-extrabold text-[#0f172a]">
              مشروع كامل… مش جزء
            </h3>

            <ul className="mt-6 space-y-3">
              {included.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-7 text-[#475569]"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#d1fae5] text-[#047857]">
                    <Check size={13} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-5">
              <h4 className="flex items-center gap-2 text-base font-bold text-[#0f172a]">
                <Wallet size={18} className="text-[#2563eb]" />
                طريقة الدفع
              </h4>
              <ul className="mt-4 space-y-2.5">
                {paymentNotes.map((note) => (
                  <li
                    key={note}
                    className="flex items-start gap-2 text-sm leading-6 text-[#5b6b80]"
                  >
                    <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]/60" />
                    {note}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="flex items-center gap-2 text-xs font-semibold text-[#1d4ed8]">
                  <CalendarClock size={15} />
                  المدة
                </p>
                <p className="mt-2 text-sm leading-6 text-[#475569]">
                  بالاتفاق: أسبوع لو الكلية تسمح، أو أكثر حسب الظروف.
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <p className="flex items-center gap-2 text-xs font-semibold text-[#1d4ed8]">
                  <Clock3 size={15} />
                  مناسب لمين؟
                </p>
                <p className="mt-2 text-sm leading-6 text-[#475569]">
                  نظم المعلومات والحاسبات وأي كلية عايزة مشروع موقع أو نظام.
                </p>
              </div>
            </div>

            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25d366] px-5 py-3.5 text-base font-bold text-[#04240f] transition-transform hover:scale-[1.02]"
            >
              <MessageCircle size={19} />
              اطلب مشروعك على واتساب
            </a>

            <p className="mt-3 flex items-start gap-2 text-[11px] leading-5 text-[#64748b]">
              <Info size={14} className="mt-0.5 shrink-0" />
              المبالغ دي حصة كل فرد بعد القسمة، وليست سعر المشروع. أي تفاصيل
              إضافية بتتفق قبل البدء.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
