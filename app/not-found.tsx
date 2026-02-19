/**
 * 404 Not Found 페이지
 * - 존재하지 않는 경로에 접근했을 때 표시됩니다.
 * - Next.js App Router의 not-found.tsx 파일 컨벤션을 따릅니다.
 */

import Link from "next/link"
import { FileQuestion } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <FileQuestion className="h-16 w-16 text-muted-foreground" />
      <h2 className="text-3xl font-bold">404</h2>
      <p className="text-lg text-muted-foreground">
        요청하신 페이지를 찾을 수 없습니다.
      </p>
      <Button asChild>
        <Link href="/">홈으로 돌아가기</Link>
      </Button>
    </div>
  )
}
