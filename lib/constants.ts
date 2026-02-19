/**
 * 사이트 전역 상수 정의
 * - 사이트 메타데이터, 네비게이션 항목 등을 한 곳에서 관리합니다.
 * - 새로운 페이지 추가 시 NAV_ITEMS에 항목을 추가하면 Header에 자동 반영됩니다.
 */

/** 사이트 기본 메타데이터 */
export const SITE_CONFIG = {
  name: "Next.js Starter Kit",
  description: "Next.js 16 + TailwindCSS v4 + shadcn/ui 스타터킷",
  url: "https://example.com",
} as const

/** 네비게이션 메뉴 항목 */
export const NAV_ITEMS = [
  { label: "홈", href: "/" },
  { label: "소개", href: "/about" },
  { label: "대시보드", href: "/dashboard" },
] as const

/** 인증 관련 경로 */
export const AUTH_ROUTES = {
  login: "/login",
  register: "/register",
} as const
