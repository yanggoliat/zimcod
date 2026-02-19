/**
 * 홈 페이지
 * - 히어로 섹션: 프로젝트 소개 텍스트와 CTA 버튼
 * - 기능 카드 섹션: 사용된 기술 스택을 카드로 소개
 * - 서버 컴포넌트로 동작합니다 (데이터 fetch나 상태 불필요).
 */

import Link from "next/link"
import {
  Rocket,
  Palette,
  Shield,
  Zap,
  Code2,
  Moon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

/** 기능 카드에 표시할 데이터 */
const features = [
  {
    icon: Rocket,
    title: "Next.js 16",
    description:
      "App Router + Turbopack 기본 탑재. React 19 기반의 최신 프레임워크.",
  },
  {
    icon: Palette,
    title: "TailwindCSS v4",
    description:
      "CSS-first 설정. tailwind.config 없이 @theme 디렉티브로 커스텀.",
  },
  {
    icon: Shield,
    title: "TypeScript",
    description:
      "타입 안전성으로 런타임 에러를 줄이고 개발자 경험을 향상.",
  },
  {
    icon: Code2,
    title: "shadcn/ui",
    description:
      "Radix UI 기반의 재사용 가능한 컴포넌트. 복사해서 자유롭게 수정 가능.",
  },
  {
    icon: Moon,
    title: "다크 모드",
    description:
      "next-themes로 시스템/라이트/다크 테마를 자유롭게 전환.",
  },
  {
    icon: Zap,
    title: "빠른 시작",
    description:
      "프로젝트 구조, 레이아웃, 인증 UI, API Route까지 모두 포함.",
  },
]

export default function HomePage() {
  return (
    <div className="container mx-auto px-4">
      {/* ===== 히어로 섹션 ===== */}
      <section className="flex flex-col items-center justify-center gap-6 pb-8 pt-16 text-center md:pt-24">
        <Badge variant="secondary" className="text-sm">
          Next.js 16 + TailwindCSS v4 + shadcn/ui
        </Badge>
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
          웹 개발을 <span className="text-primary">빠르게</span> 시작하세요
        </h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          최신 기술 스택이 사전 구성된 스타터킷으로 프로젝트 설정에 드는 시간을
          절약하고, 비즈니스 로직에 집중하세요.
        </p>
        {/* CTA 버튼 */}
        <div className="flex gap-4">
          <Button asChild size="lg">
            <Link href="/dashboard">대시보드 보기</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/about">자세히 알아보기</Link>
          </Button>
        </div>
      </section>

      {/* ===== 기능 카드 섹션 ===== */}
      <section className="mx-auto grid max-w-5xl gap-6 pb-16 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card
            key={feature.title}
            className="transition-shadow hover:shadow-lg"
          >
            <CardHeader>
              {/* 아이콘을 동적으로 렌더링 */}
              <feature.icon className="mb-2 h-8 w-8 text-primary" />
              <CardTitle>{feature.title}</CardTitle>
              <CardDescription>{feature.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </div>
  )
}
