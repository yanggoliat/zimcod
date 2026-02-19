/**
 * Hello API Route (GET)
 * - 간단한 GET API 예시입니다.
 * - Next.js App Router의 Route Handler 패턴을 보여줍니다.
 * - 경로: GET /api/hello
 *
 * Route Handler 특징:
 * - app/api/ 디렉토리 안에 route.ts 파일을 생성합니다.
 * - HTTP 메서드명(GET, POST 등)을 export하면 해당 메서드만 처리합니다.
 * - Response 객체를 반환합니다 (Web API 표준).
 */

import { NextResponse } from "next/server"

export async function GET() {
  return NextResponse.json({
    message: "안녕하세요! API가 정상 동작합니다.",
    timestamp: new Date().toISOString(),
  })
}
