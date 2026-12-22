"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";
import { GraduationCap, Menu, MessageCircle, X } from "lucide-react";
import { defaultWhatsappMessage, siteConfig, whatsappLink } from "@/data/site";

const menuItems = [
  { label: "الرئيسية", href: "/#home" },
  { label: "المشاريع", href: "/#projects" },
  { label: "محتوى المشروع", href: "/#chapters" },
  { label: "السعر", href: "/#pricing" },
  { label: "الأسئلة", href: "/#faq" },
];

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link
          href="/"
          className="group flex items-center gap-3"
          onClick={() => setIsMenuOpen(false)}
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#2563eb] text-white shadow-lg shadow-[#2563eb]/25">
            <GraduationCap size={24} strokeWidth={2.2} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-base font-extrabold text-[#0f172a] sm:text-lg">
              {siteConfig.shortName}
            </span>
            <span className="text-[11px] font-medium text-[#64748b]">
              مشروعك هيتعمل مناسب لفكرتك
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {menuItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#475569] transition-colors hover:text-[#1d4ed8]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-2 rounded-xl bg-[#2563eb] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#1d4ed8] sm:inline-flex"
          >
            <MessageCircle size={18} />
            اطلب مشروعك
          </a>

          <button
            type="button"
            aria-label={isMenuOpen ? "إغلاق القائمة" : "فتح القائمة"}
            aria-expanded={isMenuOpen}
            onClick={() => setIsMenuOpen((open) => !open)}
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-[#0f172a] transition-colors hover:border-[#2563eb]/40 hover:text-[#1d4ed8] lg:hidden"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="border-t border-slate-200 bg-white px-5 pb-5 pt-2 lg:hidden"
        >
          {menuItems.map((item, index) => (
            <motion.div
              key={item.href}
              initial={{ x: 16, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className="block rounded-xl px-4 py-3 text-sm font-medium text-[#475569] transition-colors hover:bg-[#f1f5fb] hover:text-[#0f172a]"
              >
                {item.label}
              </Link>
            </motion.div>
          ))}
          <a
            href={whatsappLink(defaultWhatsappMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-4 py-3 text-sm font-bold text-white"
          >
            <MessageCircle size={18} />
            اطلب مشروعك على واتساب
          </a>
        </motion.div>
      ) : null}
    </motion.nav>
  );
}
