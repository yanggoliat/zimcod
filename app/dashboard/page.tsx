/**
 * 대시보드 페이지 — shadcn/ui 컴포넌트 쇼케이스
 * - 설치된 shadcn/ui 컴포넌트들의 사용 예시를 보여줍니다.
 * - Tabs로 섹션을 구분하여 다양한 컴포넌트를 시연합니다.
 * - 서버 컴포넌트로 동작합니다.
 */

import type { Metadata } from "next"
import {
  BarChart3,
  Users,
  CreditCard,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"

export const metadata: Metadata = {
  title: "대시보드",
  description: "shadcn/ui 컴포넌트 쇼케이스 대시보드",
}

/** 샘플 통계 데이터 */
const stats = [
  {
    title: "총 매출",
    value: "₩45,231,890",
    change: "+20.1%",
    trend: "up" as const,
    icon: CreditCard,
  },
  {
    title: "구독자",
    value: "2,350",
    change: "+180",
    trend: "up" as const,
    icon: Users,
  },
  {
    title: "활성 사용자",
    value: "1,247",
    change: "-3.2%",
    trend: "down" as const,
    icon: Activity,
  },
  {
    title: "전환율",
    value: "12.5%",
    change: "+2.4%",
    trend: "up" as const,
    icon: BarChart3,
  },
]

/** 샘플 최근 활동 데이터 */
const recentActivities = [
  { name: "김민수", action: "새 주문 생성", time: "2분 전", initials: "김" },
  { name: "이지은", action: "결제 완료", time: "5분 전", initials: "이" },
  { name: "박준형", action: "회원가입", time: "12분 전", initials: "박" },
  { name: "최서연", action: "리뷰 작성", time: "30분 전", initials: "최" },
  { name: "정현우", action: "문의 등록", time: "1시간 전", initials: "정" },
]

export default function DashboardPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold">대시보드</h1>
          <p className="mt-2 text-muted-foreground">
            shadcn/ui 컴포넌트 쇼케이스입니다.
          </p>
        </div>
        <Button>보고서 다운로드</Button>
      </div>

      {/* ===== 통계 카드 ===== */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center text-xs text-muted-foreground">
                {stat.trend === "up" ? (
                  <ArrowUpRight className="mr-1 h-3 w-3 text-green-500" />
                ) : (
                  <ArrowDownRight className="mr-1 h-3 w-3 text-red-500" />
                )}
                {stat.change}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Separator className="my-8" />

      {/* ===== Tabs: 활동 / 컴포넌트 ===== */}
      <Tabs defaultValue="activity" className="w-full">
        <TabsList>
          <TabsTrigger value="activity">최근 활동</TabsTrigger>
          <TabsTrigger value="components">컴포넌트 예시</TabsTrigger>
        </TabsList>

        {/* 최근 활동 탭 */}
        <TabsContent value="activity">
          <Card>
            <CardHeader>
              <CardTitle>최근 활동</CardTitle>
              <CardDescription>최근 사용자 활동 목록입니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {activity.initials}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{activity.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {activity.action}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground">
                      {activity.time}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* 컴포넌트 예시 탭 */}
        <TabsContent value="components">
          <Card>
            <CardHeader>
              <CardTitle>설치된 컴포넌트</CardTitle>
              <CardDescription>
                이 스타터킷에 사전 설치된 shadcn/ui 컴포넌트 목록입니다.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {[
                  "Button",
                  "Card",
                  "Input",
                  "Label",
                  "Badge",
                  "Avatar",
                  "Dropdown Menu",
                  "Sheet",
                  "Separator",
                  "Tooltip",
                  "Tabs",
                  "Textarea",
                ].map((name) => (
                  <Badge key={name} variant="secondary">
                    {name}
                  </Badge>
                ))}
              </div>
              <Separator className="my-4" />
              <div className="flex flex-wrap gap-2">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
