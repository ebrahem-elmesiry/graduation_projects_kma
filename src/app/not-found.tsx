import Link from "next/link";
import { ArrowRight, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9fc] px-5 pt-24">
      <div className="max-w-md rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#eff6ff] text-[#2563eb]">
          <SearchX size={30} />
        </span>
        <h1 className="mt-5 text-2xl font-extrabold text-[#0f172a]">
          الصفحة غير موجودة
        </h1>
        <p className="mt-3 text-sm leading-7 text-[#5b6b80]">
          الرابط اللي فتحته مش موجود. تقدر ترجع للرئيسية أو تشوف المشاريع
          المتاحة.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-5 py-3 text-sm font-bold text-white"
          >
            الرئيسية
            <ArrowRight size={17} />
          </Link>
          <Link
            href="/#projects"
            className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#334155]"
          >
            المشاريع
          </Link>
        </div>
      </div>
    </main>
  );
}
