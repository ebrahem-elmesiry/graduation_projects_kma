"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowLeft,
  BookOpenCheck,
  Check,
  CheckCircle2,
  GraduationCap,
  Lightbulb,
  MessageCircle,
  Play,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
} from "lucide-react";
import { SectionHeading } from "@/app/components/SectionHeading";
import { formatEGP, PROJECT_TOTAL } from "@/lib/graduationPricing";
import { defaultWhatsappMessage, whatsappLink } from "@/data/site";
import type { Project, ProjectRole } from "@/data/projects";

const roleIcons: Record<ProjectRole["icon"], typeof ShoppingBag> = {
  customer: ShoppingBag,
  manager: Settings,
  student: GraduationCap,
  teacher: BookOpenCheck,
  admin: ShieldCheck,
};

const accentStyles = {
  emerald: {
    badge: "border-[#a7f3d0] bg-[#d1fae5] text-[#065f46]",
    icon: "border-[#a7f3d0] bg-[#ecfdf5] text-[#047857]",
  },
  indigo: {
    badge: "border-[#c7d2fe] bg-[#e0e7ff] text-[#3730a3]",
    icon: "border-[#c7d2fe] bg-[#eef2ff] text-[#4338ca]",
  },
} as const;

export function ProjectDetail({
  project,
  related,
}: {
  project: Project;
  related: Project;
}) {
  const styles = accentStyles[project.accent];

  return (
    <div className="pb-4 pt-24">
      <section className="relative overflow-hidden pb-14 pt-6">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-32 top-0 h-80 w-80 rounded-full bg-[#2563eb]/10 blur-3xl" />
          <div className="absolute -left-24 top-40 h-80 w-80 rounded-full bg-[#38bdf8]/15 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <nav className="flex flex-wrap items-center gap-2 text-xs text-[#64748b]">
            <Link href="/" className="transition-colors hover:text-[#1d4ed8]">
              الرئيسية
            </Link>
            <span>/</span>
            <Link
              href="/#projects"
              className="transition-colors hover:text-[#1d4ed8]"
            >
              المشاريع
            </Link>
            <span>/</span>
            <span className="text-[#475569]">{project.shortTitle}</span>
          </nav>

          <div className="mt-8 grid items-center gap-9 lg:grid-cols-[1fr_1.05fr]">
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              <span
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${styles.badge}`}
              >
                <Sparkles size={14} />
                {project.category}
              </span>
              <h1 className="mt-5 text-3xl font-extrabold leading-[1.4] text-[#0f172a] sm:text-4xl lg:text-[2.7rem]">
                {project.title}
              </h1>
              <p className="mt-4 max-w-xl text-base leading-8 text-[#5b6b80]">
                {project.tagline}
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-6 py-3.5 text-base font-bold text-[#04240f] transition-transform hover:scale-[1.02]"
                >
                  <MessageCircle size={19} />
                  اطلب مشروعك على واتساب
                </a>
                <Link
                  href="/#calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-bold text-[#334155] transition-colors hover:border-[#2563eb]/40 hover:text-[#1d4ed8]"
                >
                  احسب حصتك
                  <ArrowLeft size={18} />
                </Link>
              </div>

              <p className="mt-5 flex items-start gap-2 text-xs leading-6 text-[#64748b]">
                <CheckCircle2
                  size={15}
                  className="mt-0.5 shrink-0 text-[#16a34a]"
                />
                الصور والفيديو المعروضين حاليًا مؤقتين، وسيتم استبدالهم بأصول
                حقيقية من المشروع.
              </p>
            </motion.div>

            <motion.div
              initial={{ x: -30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10"
            >
              <div className="relative aspect-[16/10] bg-[#0b1220]">
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#eef2f9] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="شوفه بيشتغل"
            title={
              <>
                فيديو قصير… <span className="text-[#2563eb]">وتجربة كاملة</span>
              </>
            }
            description="الفيديو هيوضح تجربة الاستخدام من أول خطوة لحد آخر خطوة. الصور تحت تغطي أهم الشاشات."
          />

          <motion.div
            initial={{ y: 26, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55 }}
            className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm"
          >
            <div className="relative aspect-video bg-[#0b1220]">
              {project.video.url ? (
                <video
                  controls
                  preload="none"
                  poster={project.video.poster}
                  className="h-full w-full object-cover"
                >
                  <source src={project.video.url} />
                </video>
              ) : (
                <>
                  <Image
                    src={project.video.poster}
                    alt={`غلاف ${project.video.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 900px"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08111d]/85 via-[#08111d]/20 to-[#08111d]/20" />
                  <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-[#0b1220]/80 px-3 py-1 text-xs font-medium text-slate-200 backdrop-blur">
                    الفيديو قيد التجهيز
                  </span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex flex-col items-center gap-3 text-center">
                      <span className="flex h-16 w-16 items-center justify-center rounded-full border border-white/20 bg-[#0b1220]/70 text-white backdrop-blur">
                        <Play size={26} className="mr-1 fill-white" />
                      </span>
                      <span className="rounded-full bg-[#0b1220]/80 px-4 py-1.5 text-xs font-semibold text-slate-100 backdrop-blur">
                        الفيديو هيتضاف قريبًا
                      </span>
                    </span>
                  </div>
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-lg font-bold text-white sm:text-xl">
                      {project.video.title}
                    </p>
                    <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-200">
                      {project.video.description}
                    </p>
                  </div>
                </>
              )}
            </div>
            {project.video.url ? (
              <div className="border-t border-slate-200 p-5 sm:p-6">
                <p className="text-lg font-bold text-[#0f172a] sm:text-xl">
                  {project.video.title}
                </p>
                <p className="mt-1 max-w-2xl text-sm leading-6 text-[#5b6b80]">
                  {project.video.description}
                </p>
              </div>
            ) : null}
          </motion.div>

          <div className="mt-10">
            <h3 className="text-lg font-bold text-[#0f172a]">صور من المشروع</h3>
            <p className="mt-1 text-sm text-[#64748b]">
              اسحب الصور يمين وشمال تشوف باقي الشاشات.
            </p>
            <div className="mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
              {project.gallery.map((item, idx) => (
                <figure
                  key={idx}
                  className={`shrink-0 snap-start ${
                    item.orientation === "tall"
                      ? "w-[190px] sm:w-[230px]"
                      : "w-[300px] sm:w-[400px]"
                  }`}
                >
                  <div
                    className={`relative overflow-hidden rounded-2xl border border-slate-200 bg-[#0b1220] ${
                      item.orientation === "tall"
                        ? "aspect-[9/16]"
                        : "aspect-video"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 300px, 400px"
                      className="object-cover"
                    />
                  </div>
                  <figcaption className="mt-2 text-sm font-medium text-[#475569]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-[#bfdbfe] bg-[#eff6ff] p-6 shadow-sm sm:p-8"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#bfdbfe] bg-white text-[#1d4ed8]">
              <Lightbulb size={21} />
            </span>
            <h3 className="mt-4 text-xl font-bold text-[#0f172a]">
              فكرة المشروع
            </h3>
            <p className="mt-3 text-sm leading-8 text-[#334155] sm:text-base">
              {project.idea}
            </p>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#eef2f9] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="المزايا"
            title={
              <>
                المشروع بيعمل إيه؟{" "}
                <span className="text-[#2563eb]">بشكل بسيط</span>
              </>
            }
            description="كل النقاط دي موجودة في المشروع، من غير أي تفاصيل تقنية."
          />

          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ y: 22, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-lg border ${styles.icon}`}
                  >
                    <Check size={17} strokeWidth={3} />
                  </span>
                  <h3 className="text-base font-bold text-[#0f172a]">
                    {feature.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-7 text-[#5b6b80]">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="خطوات الاستخدام"
            title={
              <>
                من أول خطوة… <span className="text-[#2563eb]">لآخر خطوة</span>
              </>
            }
            description="رحلة بسيطة جدًا، تقدر تفهمها من غير أي خبرة سابقة."
          />

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {project.steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ y: 22, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2563eb] text-sm font-extrabold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-4 text-sm font-bold text-[#0f172a]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-[#5b6b80]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      <section className="border-y border-slate-200 bg-[#eef2f9] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="الأدوار"
            title={
              <>
                كل دور ليه <span className="text-[#2563eb]">شغلته وصفحاته</span>
              </>
            }
            description="النظام مقسّم حسب نوع المستخدم، وكل واحد بيشوف اللي يخصه فقط."
          />

          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {project.roles.map((role, index) => {
              const Icon = roleIcons[role.icon];
              return (
                <motion.div
                  key={role.title}
                  initial={{ y: 22, opacity: 0 }}
                  whileInView={{ y: 0, opacity: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.07 }}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-xl border ${styles.icon}`}
                  >
                    <Icon size={23} />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#0f172a]">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-[#5b6b80]">
                    {role.description}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {role.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2 text-sm leading-6 text-[#475569]"
                      >
                        <Check
                          size={15}
                          strokeWidth={3}
                          className="mt-1 shrink-0 text-[#16a34a]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <h3 className="flex items-center gap-2 text-lg font-bold text-[#0f172a]">
              <CheckCircle2 size={19} className="text-[#16a34a]" />
              هتاخد إيه؟
            </h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {project.whatYouGet.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm leading-6 text-[#475569]"
                >
                  <Check
                    size={15}
                    strokeWidth={3}
                    className="mt-1 shrink-0 text-[#16a34a]"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#eef2f9] py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <motion.div
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-lg shadow-slate-900/5 sm:p-9"
          >
            <div className="grid items-center gap-6 md:grid-cols-[1fr_auto]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-[#eff6ff] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
                  المشروع كامل
                </span>
                <h2 className="mt-3 text-2xl font-extrabold text-[#0f172a] sm:text-3xl">
                  عايز مشروع تخرج لفكرتك؟
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-8 text-[#5b6b80] sm:text-base">
                  المشروع كامل بـ{" "}
                  <span className="font-extrabold text-[#0f172a]">
                    {formatEGP(PROJECT_TOTAL)}
                  </span>{" "}
                  ويتقسم على الفريق من 8 لـ 12 فرد. مفيش دفع مقدم، والدفع على 5
                  مراحل بعد ما تشوف إثبات كل جزء.
                </p>
              </div>
              <div className="flex flex-col gap-3">
                <a
                  href={whatsappLink(defaultWhatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#25d366] px-6 py-3.5 text-sm font-bold text-[#04240f]"
                >
                  <MessageCircle size={18} />
                  اطلب مشروعك
                </a>
                <Link
                  href="/#calculator"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-[#334155] transition-colors hover:border-[#2563eb]/40 hover:text-[#1d4ed8]"
                >
                  احسب حصتك
                  <ArrowLeft size={17} />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <SectionHeading title="مشاريع أخرى" />
          <motion.div
            initial={{ y: 22, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5 }}
            className="mt-8 grid gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-[0.55fr_1fr] sm:items-center sm:p-6"
          >
            <Link
              href={`/projects/${related.slug}`}
              className="relative block aspect-video overflow-hidden rounded-2xl border border-slate-200 bg-[#0b1220]"
            >
              <Image
                src={related.cover.src}
                alt={related.cover.alt}
                fill
                sizes="(max-width: 640px) 90vw, 340px"
                className="object-cover"
              />
            </Link>
            <div>
              <span className="text-xs font-semibold text-[#64748b]">
                {related.category}
              </span>
              <h3 className="mt-2 text-xl font-extrabold text-[#0f172a]">
                {related.title}
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#5b6b80]">
                {related.summary}
              </p>
              <Link
                href={`/projects/${related.slug}`}
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#2563eb]/30 px-5 py-2.5 text-sm font-bold text-[#1d4ed8] transition-colors hover:bg-[#eff6ff]"
              >
                شوف تفاصيل المشروع
                <ArrowLeft size={16} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
