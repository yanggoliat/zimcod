"use client"

/**
 * 다크모드 토글 버튼 컴포넌트
 * - 라이트 / 다크 / 시스템 테마를 전환하는 드롭다운 메뉴입니다.
 * - lucide-react의 Sun, Moon, Monitor 아이콘을 사용합니다.
 * - shadcn/ui의 DropdownMenu와 Button을 활용합니다.
 */

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export function ModeToggle() {
  /* setTheme: 테마를 "light" | "dark" | "system"으로 변경하는 함수 */
  const { setTheme } = useTheme()

  return (
    <DropdownMenu>
      {/* 트리거 버튼: 현재 테마에 따라 Sun 또는 Moon 아이콘을 표시 */}
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          {/* 라이트 모드일 때 보이는 Sun 아이콘 */}
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          {/* 다크 모드일 때 보이는 Moon 아이콘 */}
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">테마 변경</span>
        </Button>
      </DropdownMenuTrigger>

      {/* 드롭다운 메뉴: 3가지 테마 선택지 */}
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => setTheme("light")}>
          라이트
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>
          다크
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>
          시스템
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
