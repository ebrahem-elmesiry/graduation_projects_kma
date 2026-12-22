import type { Metadata, Viewport } from "next";
import { Tajawal } from "next/font/google";
import "../styles/index.css";
import { Providers } from "./providers";
import { Toaster } from "@/app/components/ui/sonner";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: "معرض مشاريع التخرج | مشروعك هيتعمل مناسب لفكرتك",
    template: "%s | معرض مشاريع التخرج",
  },
  description:
    "مشاريع تخرج منفّذة بالكامل بالصور والفيديو، مع شرح كل فصل وطريقة تقديم المشروع. المشروع كامل بـ 8000 جنيه يتقسم على الفريق، والدفع على مراحل بدون مقدم.",
  keywords: [
    "مشاريع تخرج",
    "مشروع تخرج نظم معلومات",
    "مشروع تخرج حاسبات",
    "مشروع تخرج موقع",
    "مشروع تخرج متجر إلكتروني",
    "مشروع تخرج نظام إدارة",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    locale: "ar_EG",
    title: "معرض مشاريع التخرج | مشروعك هيتعمل مناسب لفكرتك",
    description:
      "شوف مشاريع تخرج منفّذة بالكامل، واعرف السعر والمراحل وطريقة التسليم قبل ما تبدأ.",
    siteName: siteConfig.name,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f7f9fc",
  colorScheme: "light",
};

const tajawal = Tajawal({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-tajawal",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={tajawal.variable}
      suppressHydrationWarning
    >
      <body className="bg-[#f7f9fc] text-[#0f172a] antialiased">
        <Providers>
          <Navbar />
          {children}
          <Footer />
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
