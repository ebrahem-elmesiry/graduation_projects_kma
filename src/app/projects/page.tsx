import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FolderOpen } from "lucide-react";
import { ProjectsSection } from "@/app/components/ProjectsSection";

export const metadata: Metadata = {
  title: "المشاريع",
  description:
    "كل مشاريع التخرج المنفّذة بالكامل: متجر إلكتروني ونظام إدارة كلية، بالصور والفيديو والتفاصيل الكاملة.",
};

export default function ProjectsPage() {
  return (
    <main className="min-h-screen bg-[#f7f9fc] pt-24">
      <section className="relative overflow-hidden px-5 pb-4 pt-10 sm:px-8">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-[#2563eb]/10 blur-3xl" />
          <div className="absolute left-0 top-24 h-72 w-72 rounded-full bg-[#38bdf8]/15 blur-3xl" />
        </div>
        <div className="mx-auto max-w-6xl">
          <nav className="flex items-center gap-2 text-xs text-[#64748b]">
            <Link href="/" className="transition-colors hover:text-[#1d4ed8]">
              الرئيسية
            </Link>
            <span>/</span>
            <span className="text-[#475569]">المشاريع</span>
          </nav>

          <div className="mx-auto mt-8 max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2563eb]/20 bg-white px-4 py-1.5 text-sm font-semibold text-[#1d4ed8] shadow-sm">
              <FolderOpen size={16} />
              كل المشاريع
            </span>
            <h1 className="mt-5 text-3xl font-extrabold leading-[1.4] text-[#0f172a] sm:text-4xl">
              مشاريع تخرج منفّذة بالكامل
            </h1>
            <p className="mt-4 text-base leading-8 text-[#5b6b80]">
              اختار المشروع اللي أقرب لفكرتك، وشوف الصور والفيديو والمزايا
              والخطوات. وتقدر تطلب مشروع جديد مناسب لفكرة مشروعك.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/#pricing"
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563eb] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1d4ed8]"
              >
                شوف السعر والمراحل
                <ArrowLeft size={17} />
              </Link>
              <Link
                href="/#calculator"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#334155] transition-colors hover:border-[#2563eb]/40 hover:text-[#1d4ed8]"
              >
                احسب حصتك
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ProjectsSection showHeading={false} />
    </main>
  );
}
