"use client"

/**
 * 에러 바운더리 (Error Boundary)
 * - 렌더링 중 에러가 발생하면 이 컴포넌트가 표시됩니다.
 * - Next.js App Router의 error.tsx 파일 컨벤션을 따릅니다.
 * - 반드시 "use client"여야 합니다 (React Error Boundary는 클라이언트 전용).
 * - reset() 함수로 에러 복구를 시도할 수 있습니다.
 */

import { useEffect } from "react"
import { AlertTriangle } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  /* 에러 발생 시 콘솔에 기록 (프로덕션에서는 Sentry 등으로 전송) */
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <AlertTriangle className="h-16 w-16 text-destructive" />
      <h2 className="text-3xl font-bold">오류가 발생했습니다</h2>
      <p className="text-lg text-muted-foreground">
        예상치 못한 문제가 발생했습니다. 다시 시도해 주세요.
      </p>
      {/* reset()을 호출하면 에러 바운더리를 초기화하고 리렌더링을 시도합니다 */}
      <Button onClick={() => reset()}>다시 시도</Button>
    </div>
  )
}
