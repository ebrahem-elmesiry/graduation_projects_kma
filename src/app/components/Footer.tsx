import Link from "next/link";
import { GraduationCap, MessageCircle } from "lucide-react";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/data/site";

const footerLinks = [
  { label: "المشاريع", href: "/#projects" },
  { label: "محتوى المشروع", href: "/#chapters" },
  { label: "السعر", href: "/#pricing" },
  { label: "الأسئلة", href: "/#faq" },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-12 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-start">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563eb] text-white">
                <GraduationCap size={24} strokeWidth={2.2} />
              </span>
              <span className="text-lg font-extrabold text-[#0f172a]">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-4 max-w-md text-sm leading-7 text-[#5b6b80]">
              مشاريع تخرج منفّذة بالكامل، مع صور وشرح وتقسيم فصول وتسليم
              ومتابعة لحد المناقشة. مشروعك هيتعمل مناسب لفكرة مشروعك.
            </p>
            <a
              href={whatsappLink(defaultWhatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#25d366] px-5 py-2.5 text-sm font-bold text-[#04240f] transition-transform hover:scale-[1.02]"
            >
              <MessageCircle size={17} />
              كلمني على واتساب
            </a>
          </div>

          <div className="grid grid-cols-2 gap-6 text-sm">
            <div>
              <p className="font-bold text-[#0f172a]">روابط سريعة</p>
              <ul className="mt-3 space-y-2.5">
                {footerLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-[#5b6b80] transition-colors hover:text-[#1d4ed8]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-bold text-[#0f172a]">معلومات مهمة</p>
              <ul className="mt-3 space-y-2.5 text-[#5b6b80]">
                <li>السعر للمشروع كامل</li>
                <li>يتقسم على 8–12 فرد</li>
                <li>مفيش دفع مقدم</li>
                <li>دفع على 5 مراحل</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-[#64748b] sm:flex-row">
          <p>© 2026 {siteConfig.name}. جميع الحقوق محفوظة.</p>
          <a
            href="/#home"
            className="rounded-full border border-slate-200 px-4 py-2 text-[#64748b] transition-colors hover:border-[#2563eb]/40 hover:text-[#1d4ed8]"
          >
            العودة للأعلى ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
