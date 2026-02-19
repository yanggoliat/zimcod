/**
 * About (소개) 페이지
 * - 스타터킷에 포함된 기술 스택과 프로젝트 구조를 설명합니다.
 * - 서버 컴포넌트로 동작합니다.
 */

import type { Metadata } from "next"
import { FolderTree, Package, Layers } from "lucide-react"
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"

/** 이 페이지의 메타데이터 (SEO) - layout.tsx의 template에 의해 "소개 | 사이트명"으로 표시됨 */
export const metadata: Metadata = {
  title: "소개",
  description: "Next.js 16 스타터킷의 기술 스택과 프로젝트 구조를 소개합니다.",
}

/** 사용된 기술 목록 */
const techStack = [
  { name: "Next.js 16", category: "프레임워크" },
  { name: "React 19", category: "UI 라이브러리" },
  { name: "TypeScript", category: "언어" },
  { name: "TailwindCSS v4", category: "스타일링" },
  { name: "shadcn/ui", category: "컴포넌트" },
  { name: "lucide-react", category: "아이콘" },
  { name: "next-themes", category: "다크모드" },
]

export default function AboutPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <h1 className="text-4xl font-bold">소개</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        이 스타터킷은 최신 웹 개발 기술 스택을 사전 구성하여 빠르게 프로젝트를
        시작할 수 있도록 도와줍니다.
      </p>

      <Separator className="my-8" />

      {/* ===== 기술 스택 ===== */}
      <section>
        <div className="mb-6 flex items-center gap-2">
          <Package className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-semibold">기술 스택</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <Badge key={tech.name} variant="outline" className="text-sm">
              {tech.name}
              <span className="ml-1 text-muted-foreground">
                ({tech.category})
              </span>
            </Badge>
          ))}
        </div>
      </section>

      <Separator className="my-8" />

      {/* ===== 프로젝트 구조 ===== */}
      <section>
        <div className="mb-6 flex items-center gap-2">
          <FolderTree className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-semibold">프로젝트 구조</h2>
        </div>
        <Card>
          <CardContent className="pt-6">
            <pre className="overflow-x-auto text-sm leading-relaxed">
{`app/
├── layout.tsx          ← 루트 레이아웃 (ThemeProvider)
├── page.tsx            ← 홈 페이지
├── globals.css         ← TailwindCSS v4 설정
├── loading.tsx         ← 로딩 UI
├── not-found.tsx       ← 404 페이지
├── error.tsx           ← 에러 바운더리
├── about/page.tsx      ← 소개 페이지
├── dashboard/page.tsx  ← 대시보드
├── login/page.tsx      ← 로그인
├── register/page.tsx   ← 회원가입
└── api/
    ├── hello/route.ts  ← GET API 예시
    └── users/route.ts  ← CRUD API 예시
components/
├── layout/
│   ├── header.tsx      ← 네비게이션 헤더
│   └── footer.tsx      ← 푸터
├── theme-provider.tsx  ← 다크모드 Provider
├── mode-toggle.tsx     ← 테마 토글 버튼
└── ui/                 ← shadcn/ui 컴포넌트
lib/
├── utils.ts            ← cn() 유틸리티
└── constants.ts        ← 사이트 상수`}
            </pre>
          </CardContent>
        </Card>
      </section>

      <Separator className="my-8" />

      {/* ===== 주요 특징 ===== */}
      <section>
        <div className="mb-6 flex items-center gap-2">
          <Layers className="h-6 w-6 text-primary" />
          <h2 className="text-2xl font-semibold">주요 특징</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">App Router</CardTitle>
              <CardDescription>
                파일 시스템 기반 라우팅. layout, loading, error, not-found 등
                파일 컨벤션을 활용합니다.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">서버 & 클라이언트 컴포넌트</CardTitle>
              <CardDescription>
                기본은 서버 컴포넌트. 상호작용이 필요한 곳만 &quot;use client&quot;를
                선언합니다.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">다크 모드</CardTitle>
              <CardDescription>
                next-themes로 시스템 설정을 감지하고 수동 전환도 지원합니다.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">반응형 디자인</CardTitle>
              <CardDescription>
                TailwindCSS의 반응형 유틸리티로 모바일부터 데스크톱까지 대응합니다.
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </section>
    </div>
  )
}
