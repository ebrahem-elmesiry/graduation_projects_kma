"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { siteConfig } from "@/data/site";

const previews = [
  {
    src: "/images/portfolio/ecommerce.png",
    alt: "الصفحة الرئيسية لمتجر إلكتروني",
    title: "Exclusive Store — منصة تسوّق وإدارة مبيعات",
    description:
      "متجر يتيح للعملاء تصفّح المنتجات وتتبع الطلبات، مع لوحة لإدارة المخزون والطلبات ومتابعة المبيعات.",
  },
  {
    src: "/images/portfolio/saas-task-manager.png",
    alt: "لوحة مساحات العمل في TaskFlow",
    title: "TaskFlow — منصة لتنظيم شغل الفرق",
    description:
      "مساحات عمل لتنظيم المشاريع وتوزيع المهام ومتابعة تقدّم الفريق على لوحات كانبان.",
  },
];

export function PortfolioSection() {
  const portfolioUrl = siteConfig.portfolioUrl.trim();
  const Card = portfolioUrl ? "a" : "div";
  const galleryRef = useRef<HTMLDivElement>(null);
  const [navigation, setNavigation] = useState({
    previous: false,
    next: false,
  });
  const showNavigation = navigation.previous || navigation.next;

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    function updateNavigation() {
      if (!gallery) return;
      const maxOffset = gallery.scrollWidth - gallery.clientWidth;
      const offset = Math.abs(gallery.scrollLeft);
      const previous = maxOffset > 1 && offset > 1;
      const next = maxOffset - offset > 1;
      setNavigation((current) =>
        current.previous === previous && current.next === next
          ? current
          : { previous, next },
      );
    }

    const observer = new ResizeObserver(updateNavigation);
    observer.observe(gallery);
    gallery.addEventListener("scroll", updateNavigation, { passive: true });
    updateNavigation();

    return () => {
      observer.disconnect();
      gallery.removeEventListener("scroll", updateNavigation);
    };
  }, []);

  function scrollGallery(direction: number) {
    const gallery = galleryRef.current;
    if (!gallery) return;
    const [first, second] = gallery.children;
    if (!first || !second) return;

    const step =
      first.getBoundingClientRect().left - second.getBoundingClientRect().left;
    gallery.scrollBy({
      left: -direction * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section aria-labelledby="portfolio-heading" className="pb-16 md:pb-24">
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Card
          {...(portfolioUrl
            ? {
                href: portfolioUrl,
                target: "_blank",
                rel: "noopener noreferrer",
              }
            : {})}
          className="group block rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 sm:p-8 [&:any-link:hover]:border-blue-300"
        >
          <h2
            id="portfolio-heading"
            className={`text-2xl font-extrabold text-slate-900 sm:text-3xl ${showNavigation ? "pl-24" : ""}`}
          >
            شوف شغلي الشخصي
          </h2>

          <div
            ref={galleryRef}
            id="portfolio-previews"
            dir="rtl"
            className="mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-2"
          >
            {previews.map(({ src, alt, title, description }) => (
              <figure
                key={src}
                className="w-[85%] shrink-0 snap-start overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 md:w-[calc(50%-0.5rem)]"
              >
                <div className="relative aspect-video">
                  <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(min-width: 1152px) 500px, (min-width: 768px) 50vw, 85vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="space-y-1 px-4 py-3">
                  <p className="text-sm font-bold text-slate-900">{title}</p>
                  <p className="text-sm leading-6 text-slate-600">
                    {description}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {portfolioUrl && (
            <span className="mt-5 inline-flex items-center gap-2 font-bold text-blue-700 group-hover:underline">
              افتح البروفايل
              <ArrowUpLeft size={18} aria-hidden="true" />
            </span>
          )}
        </Card>
        {showNavigation && (
          <div
            dir="rtl"
            className="absolute top-4 left-10 flex gap-2 sm:top-7 sm:left-16"
          >
            <button
              type="button"
              aria-label="المشروع السابق"
              aria-controls="portfolio-previews"
              disabled={!navigation.previous}
              onClick={() => scrollGallery(-1)}
              className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-blue-700 enabled:cursor-pointer enabled:hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-40"
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="المشروع التالي"
              aria-controls="portfolio-previews"
              disabled={!navigation.next}
              onClick={() => scrollGallery(1)}
              className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-blue-700 enabled:cursor-pointer enabled:hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-blue-600 disabled:opacity-40"
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
