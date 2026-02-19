"use client"

/**
 * 사이트 헤더 (네비게이션 바) 컴포넌트
 * - 데스크톱: 가로 네비게이션 메뉴 + 다크모드 토글 + 로그인 버튼
 * - 모바일: 햄버거 메뉴 → Sheet(슬라이드 메뉴)로 네비게이션 표시
 * - shadcn/ui의 Sheet, Button 컴포넌트와 lucide-react 아이콘을 활용합니다.
 */

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"

import { cn } from "@/lib/utils"
import { NAV_ITEMS, SITE_CONFIG, AUTH_ROUTES } from "@/lib/constants"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"
import { ModeToggle } from "@/components/mode-toggle"

export function Header() {
  /* 현재 URL 경로를 가져와서 활성 메뉴를 하이라이트합니다 */
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4">
        {/* ===== 로고 ===== */}
        <Link href="/" className="mr-6 flex items-center space-x-2 font-bold">
          {SITE_CONFIG.name}
        </Link>

        {/* ===== 데스크톱 네비게이션 (md 이상에서 표시) ===== */}
        <nav className="hidden md:flex md:flex-1 md:items-center md:gap-6">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                /* 현재 페이지와 일치하면 강조, 아니면 흐리게 */
                pathname === item.href
                  ? "text-foreground"
                  : "text-muted-foreground"
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* ===== 데스크톱 우측 영역 ===== */}
        <div className="hidden md:flex md:items-center md:gap-2">
          <ModeToggle />
          <Button asChild variant="outline" size="sm">
            <Link href={AUTH_ROUTES.login}>로그인</Link>
          </Button>
          <Button asChild size="sm">
            <Link href={AUTH_ROUTES.register}>회원가입</Link>
          </Button>
        </div>

        {/* ===== 모바일 햄버거 메뉴 (md 미만에서 표시) ===== */}
        <div className="flex flex-1 items-center justify-end gap-2 md:hidden">
          <ModeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">메뉴 열기</span>
              </Button>
            </SheetTrigger>
            {/* Sheet 슬라이드 메뉴 (오른쪽에서 나옴) */}
            <SheetContent side="right">
              <SheetTitle>{SITE_CONFIG.name}</SheetTitle>
              <nav className="mt-6 flex flex-col gap-4">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      "text-sm font-medium transition-colors hover:text-primary",
                      pathname === item.href
                        ? "text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                ))}
                {/* 모바일 인증 버튼 */}
                <div className="mt-4 flex flex-col gap-2">
                  <Button asChild variant="outline">
                    <Link href={AUTH_ROUTES.login}>로그인</Link>
                  </Button>
                  <Button asChild>
                    <Link href={AUTH_ROUTES.register}>회원가입</Link>
                  </Button>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
