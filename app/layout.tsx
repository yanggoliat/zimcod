/**
 * 루트 레이아웃 (Root Layout)
 * - 모든 페이지의 최상위 레이아웃입니다.
 * - ThemeProvider: 다크/라이트/시스템 테마를 전체 앱에 적용합니다.
 * - TooltipProvider: shadcn/ui Tooltip이 동작하려면 필수입니다.
 * - Header/Footer: 모든 페이지에 공통으로 표시됩니다.
 * - suppressHydrationWarning: 다크모드 SSR 시 hydration 경고를 방지합니다 (공식 문서 필수 사항).
 */

import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { SITE_CONFIG } from "@/lib/constants"

/* Google Fonts: Geist Sans와 Geist Mono를 CSS 변수로 등록 */
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

/** 사이트 전역 메타데이터 (SEO) */
export const metadata: Metadata = {
  title: {
    default: SITE_CONFIG.name,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    /* suppressHydrationWarning: next-themes 공식 문서 필수 사항 */
    <html lang="ko" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* attribute="class": .dark 클래스로 다크모드를 전환합니다 */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>
            <div className="flex min-h-screen flex-col">
              <Header />
              {/* main 영역이 flex-1로 남은 공간을 모두 차지합니다 */}
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
