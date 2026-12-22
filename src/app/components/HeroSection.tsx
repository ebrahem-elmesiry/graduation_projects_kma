"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  GraduationCap,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { defaultWhatsappMessage, whatsappLink } from "@/data/site";
import { PROJECT_TOTAL, formatEGP } from "@/lib/graduationPricing";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative scroll-mt-24 overflow-hidden pb-20 pt-32 sm:pt-36"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -right-32 top-10 h-96 w-96 rounded-full bg-[#2563eb]/10 blur-3xl" />
        <div className="absolute -left-24 top-64 h-80 w-80 rounded-full bg-[#38bdf8]/15 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.5]"
          style={{
            backgroundImage:
              "linear-gradient(to left, rgba(15,23,42,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,23,42,0.05) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse at 50% 0%, black 30%, transparent 72%)",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <motion.div
          initial={{ x: 40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-right"
        >
          <h1 className="mt-6 text-[2.1rem] font-extrabold leading-[1.35] text-[#0f172a] sm:text-5xl sm:leading-[1.3] lg:text-[3.4rem]">
            مشروع تخرجك
            <span className="mt-2 block bg-gradient-to-l from-[#1d4ed8] to-[#3b82f6] bg-clip-text text-transparent">
              من الفكرة لحد المناقشة
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#55647a] sm:text-lg">
            شوف مشاريع تخرج منفّذة بالكامل بالصور والفيديو، واعرف السعر والمراحل
            وطريقة التسليم قبل ما تبدأ. مش لازم تكون فاهم في البرمجة.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/#projects"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-[#2563eb]/20 transition-colors hover:bg-[#1d4ed8]"
            >
              شوف المشاريع
              <ArrowLeft
                size={19}
                className="transition-transform group-hover:-translate-x-1"
              />
            </Link>
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-6 py-3.5 text-base font-bold text-[#04240f] transition-transform hover:scale-[1.02]"
            >
              <MessageCircle size={19} />
              اطلب مشروعك على واتساب
            </a>
          </div>

          <p className="mt-6 flex items-start gap-2 text-sm font-semibold text-[#047857] sm:text-base">
            <ShieldCheck size={20} className="mt-0.5 shrink-0" />
            <span dir="rtl">مشروعك هيتعمل مناسب لفكرة مشروعك.</span>
          </p>
        </motion.div>

        <motion.div
          initial={{ x: -40, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mx-auto w-full max-w-xl lg:max-w-none"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10"
          >
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/projects/project-1/login.png"
                alt="عرض توضيحي لنظام إدارة طلاب الكلية"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-3">
              <span className="text-sm font-semibold text-[#0f172a]">
                نظام رعاية طلاب الكلية
              </span>
              <span className="rounded-full bg-[#e0e7ff] px-2.5 py-1 text-[11px] font-medium text-[#3730a3]">
                نظام إدارة
              </span>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-10 left-0 w-[62%] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/15 sm:-bottom-8"
          >
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/projects/project-2/login.png"
                alt="عرض توضيحي لمتجر أجهزة الطاقة النظيفة"
                fill
                sizes="(max-width: 1024px) 60vw, 30vw"
                className="object-cover"
              />
            </div>
            <div className="flex items-center justify-between gap-2 border-t border-slate-200 bg-white px-3 py-2">
              <span className="text-xs font-semibold text-[#0f172a]">
                متجر الطاقة النظيفة
              </span>
              <span className="rounded-full bg-[#d1fae5] px-2 py-0.5 text-[10px] font-medium text-[#065f46]">
                متجر إلكتروني
              </span>
            </div>
          </motion.div>

          <div className="absolute -top-5 left-2 rounded-2xl bg-[#0f172a] px-4 py-3 shadow-xl shadow-slate-900/20 sm:left-6">
            <p className="text-[11px] font-medium text-slate-300">
              المشروع كامل
            </p>
            <p className="text-lg font-extrabold text-white">
              {formatEGP(PROJECT_TOTAL)}
            </p>
            <p className="text-[11px] text-slate-400">يتقسم على 8–12 فرد</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
