import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

// Modern sans-serif for UI
const jakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700', '800'],
});

// Elegant serif for headings
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-heading',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
});

const siteUrl = "https://face-recognition.stomx.net";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "웹캠 AI 얼굴인식 출입통제 데모 — 설치 없이 브라우저에서 바로 테스트",
    template: "%s | 얼굴 인식 출입 통제",
  },
  description: "서버 전송 없이 브라우저에서 바로 동작하는 AI 얼굴인식 출입통제 실시간 데모. 얼굴 등록·감지·출입 기록까지 무료로 체험해 보세요.",
  keywords: ["얼굴 인식", "출입 통제", "Face Recognition", "Access Control", "AI", "보안 시스템"],
  authors: [{ name: "stomx" }],
  creator: "stomx",
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: siteUrl,
    siteName: "얼굴 인식 출입 통제 시스템",
    title: "웹캠 AI 얼굴인식 출입통제 데모 — 설치 없이 브라우저에서 바로 테스트",
    description: "서버 전송 없이 브라우저에서 바로 동작하는 AI 얼굴인식 출입통제 실시간 데모. 얼굴 등록·감지·출입 기록까지 무료로 체험해 보세요.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "얼굴 인식 출입 통제 시스템",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "웹캠 AI 얼굴인식 출입통제 데모 — 설치 없이 브라우저에서 바로 테스트",
    description: "서버 전송 없이 브라우저에서 바로 동작하는 AI 얼굴인식 출입통제 실시간 데모. 얼굴 등록·감지·출입 기록까지 무료로 체험해 보세요.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    // Google Search Console 등록 시 추가
    // google: "verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${jakartaSans.variable} ${playfair.variable} antialiased font-sans`}>
        {children}
      </body>
    </html>
  );
}
