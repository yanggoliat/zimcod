/**
 * Users API Route (GET / POST)
 * - 사용자 목록 조회(GET)와 생성(POST) API 예시입니다.
 * - 실제 프로젝트에서는 DB 연동으로 교체하세요.
 * - 경로: GET /api/users, POST /api/users
 *
 * 이 파일은 Route Handler의 다양한 패턴을 보여줍니다:
 * - Request 객체에서 body 파싱
 * - 상태 코드 반환
 * - 에러 응답 처리
 */

import { NextRequest, NextResponse } from "next/server"

/** 샘플 사용자 데이터 (실제로는 DB에서 가져옴) */
const users = [
  { id: 1, name: "김민수", email: "minsu@example.com", role: "admin" },
  { id: 2, name: "이지은", email: "jieun@example.com", role: "user" },
  { id: 3, name: "박준형", email: "junhyung@example.com", role: "user" },
]

/**
 * GET /api/users
 * 사용자 목록을 반환합니다.
 */
export async function GET() {
  return NextResponse.json({
    data: users,
    total: users.length,
  })
}

/**
 * POST /api/users
 * 새 사용자를 생성합니다 (샘플 — 실제 DB 저장 없음).
 */
export async function POST(request: NextRequest) {
  try {
    /* 요청 body를 JSON으로 파싱 */
    const body = await request.json()

    /* 필수 필드 검증 */
    if (!body.name || !body.email) {
      return NextResponse.json(
        { error: "name과 email은 필수 항목입니다." },
        { status: 400 }
      )
    }

    /* 새 사용자 객체 생성 (실제로는 DB INSERT) */
    const newUser = {
      id: users.length + 1,
      name: body.name,
      email: body.email,
      role: body.role || "user",
    }

    return NextResponse.json(
      { message: "사용자가 생성되었습니다.", data: newUser },
      { status: 201 }
    )
  } catch {
    return NextResponse.json(
      { error: "요청 처리 중 오류가 발생했습니다." },
      { status: 500 }
    )
  }
}
