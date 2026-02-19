"use client"

/**
 * 다크모드 테마 프로바이더
 * - next-themes 라이브러리를 래핑하여 앱 전체에 테마(다크/라이트/시스템) 기능을 제공합니다.
 * - 이 컴포넌트는 클라이언트 컴포넌트("use client")여야 합니다.
 * - 공식 문서: https://ui.shadcn.com/docs/dark-mode/next
 */

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return <NextThemesProvider {...props}>{children}</NextThemesProvider>
}
