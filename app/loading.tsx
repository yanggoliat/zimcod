/**
 * 전역 로딩 UI
 * - 페이지 전환 시 자동으로 표시되는 로딩 컴포넌트입니다.
 * - Next.js App Router의 loading.tsx 파일 컨벤션을 따릅니다.
 * - React Suspense의 fallback으로 자동 사용됩니다.
 */

import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      {/* animate-spin: Tailwind의 회전 애니메이션 */}
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
      <span className="sr-only">로딩 중...</span>
    </div>
  )
}
