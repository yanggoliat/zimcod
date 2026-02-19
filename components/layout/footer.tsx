/**
 * 사이트 푸터 컴포넌트
 * - 서버 컴포넌트로 동작합니다 (상태 관리가 필요 없음).
 * - 저작권 표시와 간단한 링크를 포함합니다.
 */

import { Separator } from "@/components/ui/separator"
import { SITE_CONFIG } from "@/lib/constants"

export function Footer() {
  return (
    <footer className="w-full border-t">
      <div className="container mx-auto px-4 py-6">
        <Separator className="mb-6" />
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          {/* 저작권 */}
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name}. All rights
            reserved.
          </p>
          {/* 링크 */}
          <div className="flex gap-4">
            <a
              href="https://nextjs.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Next.js
            </a>
            <a
              href="https://ui.shadcn.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              shadcn/ui
            </a>
            <a
              href="https://tailwindcss.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Tailwind CSS
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
