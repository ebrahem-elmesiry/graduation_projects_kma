"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { SectionHeading } from "@/app/components/SectionHeading";
import { projects } from "@/data/projects";

const accentStyles = {
  emerald: {
    badge: "bg-[#d1fae5] text-[#065f46] border-[#a7f3d0]",
    button:
      "text-[#047857] border-[#a7f3d0] hover:bg-[#ecfdf5] hover:border-[#6ee7b7]",
  },
  indigo: {
    badge: "bg-[#e0e7ff] text-[#3730a3] border-[#c7d2fe]",
    button:
      "text-[#4338ca] border-[#c7d2fe] hover:bg-[#eef2ff] hover:border-[#a5b4fc]",
  },
} as const;

export function ProjectsSection({
  showHeading = true,
}: {
  showHeading?: boolean;
}) {
  return (
    <section id="projects" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {showHeading ? (
          <SectionHeading
            eyebrow="المشاريع"
            title={
              <>
                مشاريع قمت بها سابقًا{" "}
                <span className="text-[#2563eb]">وشوف تفاصيل كل واحد</span>
              </>
            }
            description="كل مشروع ليه صفحة كاملة فيها صور، فيديو، المشكلة والحل، المزايا، والخطوات. اضغط على المشروع اللي يشبه فكرتك."
          />
        ) : null}

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const styles = accentStyles[project.accent];
            return (
              <motion.article
                key={project.slug}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: index * 0.1 }}
                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#2563eb]/30 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className="relative block overflow-hidden"
                >
                  <div className="relative aspect-[16/10] bg-[#0b1220]">
                    <Image
                      src={project.cover.src}
                      alt={project.cover.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <span
                    className={`absolute right-4 top-4 rounded-full border px-3 py-1 text-xs font-semibold shadow-sm ${styles.badge}`}
                  >
                    {project.category}
                  </span>
                </Link>

                <div className="p-6 sm:p-7">
                  <Link href={`/projects/${project.slug}`}>
                    <h3 className="text-xl font-extrabold text-[#0f172a] transition-colors group-hover:text-[#1d4ed8] sm:text-2xl">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="mt-3 text-sm leading-7 text-[#5b6b80] sm:text-base">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.features.slice(0, 3).map((feature) => (
                      <span
                        key={feature.title}
                        className="rounded-full border border-slate-200 bg-[#f7f9fc] px-3 py-1 text-xs text-[#475569]"
                      >
                        {feature.title}
                      </span>
                    ))}
                    <span className="rounded-full border border-slate-200 bg-[#f7f9fc] px-3 py-1 text-xs text-[#64748b]">
                      +{project.features.length - 3} مزايا
                    </span>
                  </div>

                  <Link
                    href={`/projects/${project.slug}`}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border bg-white px-4 py-3 text-sm font-bold transition-colors ${styles.button}`}
                  >
                    شوف التفاصيل
                    <ArrowLeft size={17} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs leading-6 text-[#7c8aa0]">
          * الصور والفيديوهات المعروضة حاليًا مؤقتة، وسيتم استبدالها بصور وفيديو
          حقيقية من المشروعين.
        </p>
      </div>
    </section>
  );
}
