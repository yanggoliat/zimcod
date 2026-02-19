/**
 * 로그인 페이지
 * - shadcn/ui의 Card, Input, Label, Button을 활용한 로그인 폼입니다.
 * - 실제 인증 로직은 포함되어 있지 않습니다 (UI 템플릿).
 * - 서버 컴포넌트로 동작합니다 (폼 제출은 Server Action 또는 클라이언트에서 처리).
 */

import type { Metadata } from "next"
import Link from "next/link"

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: "로그인",
  description: "계정에 로그인하세요.",
}

export default function LoginPage() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">로그인</CardTitle>
          <CardDescription>
            계정 정보를 입력하여 로그인하세요.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            {/* 이메일 입력 */}
            <div className="space-y-2">
              <Label htmlFor="email">이메일</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
              />
            </div>
            {/* 비밀번호 입력 */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">비밀번호</Label>
                <Link
                  href="#"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  비밀번호 찾기
                </Link>
              </div>
              <Input id="password" type="password" />
            </div>
            {/* 로그인 버튼 */}
            <Button type="submit" className="w-full">
              로그인
            </Button>
          </form>

          <Separator className="my-6" />

          {/* 소셜 로그인 (UI만 — 실제 연동 필요) */}
          <Button variant="outline" className="w-full">
            Google로 로그인
          </Button>
        </CardContent>
        <CardFooter className="justify-center">
          <p className="text-sm text-muted-foreground">
            계정이 없으신가요?{" "}
            <Link href="/register" className="font-medium text-primary hover:underline">
              회원가입
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
