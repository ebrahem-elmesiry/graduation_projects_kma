"use client";

import Link from "next/link";
import { motion } from "motion/react";
import {
  BadgeCheck,
  Banknote,
  Eye,
  FileCheck2,
  Layers,
  MessagesSquare,
} from "lucide-react";
import { SectionHeading } from "@/app/components/SectionHeading";

const trustPoints = [
  {
    icon: Eye,
    title: "بتشوف المشروع بعينك",
    description:
      "كل مشروع معروض بصور من الشاشات وفيديو، مش كلام مكتوب بس. تقدر تشوف شكله وطريقة شغله.",
  },
  {
    icon: Layers,
    title: "المشروع كامل مش جزء",
    description:
      "بتاخد المشروع من أول فكرة لحد التسليم، مع الفصول الخمسة والشرح الكامل لكل جزء.",
  },
  {
    icon: Banknote,
    title: "مفيش دفع مقدم",
    description:
      "بعرضلك سكرينات من جزء الشغل اللي اتعمل قبل ما تدفع، وبعدها بتدفع جزء من حصتك. مفيش مبلغ كامل من أول مرة.",
  },
  {
    icon: FileCheck2,
    title: "إثبات لكل خطوة",
    description:
      "قبل كل دفعة بتوصلك سكرينات أو عرض للجزء اللي خلص، عشان تتأكد بنفسك من الشغل قبل ما تدفع.",
  },
  {
    icon: MessagesSquare,
    title: "تقدر تطلب تعديلات",
    description:
      "تقدر تضيف اقتراحات أو تعديلات على المشروع لو حابب، وبننفذها مع بعض لحد ما يطلع بالشكل اللي يعجبك.",
  },
  {
    icon: BadgeCheck,
    title: "متابعة لحد المناقشة",
    description:
      "التسليم مش نهاية الشغل. بفضل معاك لحد ما تقدّم المشروع وتناقشه بثقة.",
  },
];

export function TrustSection() {
  return (
    <section
      id="trust"
      className="relative scroll-mt-24 border-y border-slate-200 bg-[#eef2f9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="ليه تطمن؟"
          title={
            <>
              مش بنطمنك بكلام…{" "}
              <span className="text-[#2563eb]">بنوريك الشغل نفسه</span>
            </>
          }
          description="كل حاجة مكتوبة هنا ليها دليل تشوفه: صور المشروع، طريقة الدفع، والخطوات اللي بنمشي عليها من أول يوم لحد المناقشة."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trustPoints.map((point, index) => {
            const Icon = point.icon;
            return (
              <motion.div
                key={point.title}
                initial={{ y: 24, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-[#2563eb]/40"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eff6ff] text-[#2563eb] transition-transform group-hover:scale-105">
                  <Icon size={23} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-[#0f172a]">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#5b6b80]">
                  {point.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#2563eb]/20 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
        >
          <p className="text-sm leading-7 text-[#475569] sm:text-base">
            <span className="font-bold text-[#0f172a]">
              المشاريع المعروضة هنا منفّذة بالكامل.
            </span>{" "}
            تقدر تطلب مشروع جديد مناسب لفكرتك، وتشوف إثبات كل جزء قبل ما تدفع.
          </p>
          <Link
            href="/#projects"
            className="shrink-0 rounded-xl border border-[#2563eb]/30 px-5 py-2.5 text-sm font-bold text-[#1d4ed8] transition-colors hover:bg-[#eff6ff]"
          >
            شوف المشاريع
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
