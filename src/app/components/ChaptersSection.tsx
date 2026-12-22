"use client";

import { motion } from "motion/react";
import { BookOpen, Code2, Database, Flag, Network } from "lucide-react";
import { SectionHeading } from "@/app/components/SectionHeading";
import { projectChapters, type Chapter } from "@/data/chapters";

const chapterIcons: Record<Chapter["icon"], typeof BookOpen> = {
  intro: BookOpen,
  diagrams: Network,
  database: Database,
  code: Code2,
  conclusion: Flag,
};

const chapterNames = [
  "الفصل الأول",
  "الفصل الثاني",
  "الفصل الثالث",
  "الفصل الرابع",
  "الفصل الخامس",
];

export function ChaptersSection() {
  return (
    <section id="chapters" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="محتوى المشروع"
          title={
            <>
              5 فصول…{" "}
              <span className="text-[#2563eb]">وكل فصل بيتسلّم لوحده</span>
            </>
          }
          description="مش لازم تبقى فاهم أي حاجة في البرمجة. أنا بعرضلك المشروع مقسّم لأجزاء، وكل جزء مكوّن من إيه، عشان تبقى عارف بتاخد إيه بالظبط."
        />

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projectChapters.map((chapter, index) => {
            const Icon = chapterIcons[chapter.icon];
            return (
              <motion.div
                key={chapter.number}
                initial={{ y: 26, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#eff6ff] text-[#2563eb]">
                    <Icon size={22} />
                  </span>
                  <span className="rounded-full border border-slate-200 bg-[#f7f9fc] px-3 py-1 text-xs font-semibold text-[#475569]">
                    {chapterNames[index] ?? `الفصل ${chapter.number}`}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-7 text-[#0f172a]">
                  {chapter.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#5b6b80]">
                  {chapter.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                  {chapter.contents.map((content) => (
                    <li
                      key={content}
                      className="flex items-start gap-2 text-sm leading-6 text-[#475569]"
                    >
                      <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563eb]/60" />
                      {content}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
