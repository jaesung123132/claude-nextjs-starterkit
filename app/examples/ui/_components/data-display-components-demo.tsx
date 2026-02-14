"use client";

import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

const sampleItems = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: `항목 ${i + 1}`,
  description: `이것은 ${i + 1}번째 항목의 설명입니다.`,
}));

export function DataDisplayComponentsDemo() {
  return (
    <div className="space-y-8">
      {/* Badge */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Badge</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          상태나 카테고리를 표시하는 배지 컴포넌트입니다.
        </p>
        <div className="flex flex-wrap gap-3">
          <Badge variant="default">기본</Badge>
          <Badge variant="secondary">보조</Badge>
          <Badge variant="destructive">위험</Badge>
          <Badge variant="outline">아웃라인</Badge>
        </div>
      </section>

      <Separator />

      {/* Avatar */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Avatar</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          사용자 프로필 이미지를 표시하는 아바타 컴포넌트입니다.
        </p>
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarImage src="https://github.com/shadcn.png" alt="사용자" />
            <AvatarFallback>CN</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>김</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>이</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback>박</AvatarFallback>
          </Avatar>
        </div>
      </section>

      <Separator />

      {/* Card */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Card</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          콘텐츠를 그룹화하는 카드 컴포넌트입니다.
        </p>
        <div className="grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>알림 설정</CardTitle>
              <CardDescription>알림 방식을 설정합니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                이메일, 푸시 알림 등을 설정할 수 있습니다.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>보안 설정</CardTitle>
              <CardDescription>계정 보안을 관리합니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                2단계 인증, 비밀번호 변경 등을 설정할 수 있습니다.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Table */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Table</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          데이터를 표 형식으로 표시하는 테이블 컴포넌트입니다.
        </p>
        <div className="max-w-2xl rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>이름</TableHead>
                <TableHead>역할</TableHead>
                <TableHead>상태</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">김민수</TableCell>
                <TableCell>관리자</TableCell>
                <TableCell><Badge>활성</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">이서연</TableCell>
                <TableCell>편집자</TableCell>
                <TableCell><Badge variant="secondary">대기중</Badge></TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">박지훈</TableCell>
                <TableCell>뷰어</TableCell>
                <TableCell><Badge variant="outline">비활성</Badge></TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </section>

      <Separator />

      {/* Separator */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Separator</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          콘텐츠를 구분하는 구분선 컴포넌트입니다.
        </p>
        <div className="max-w-md space-y-1">
          <p className="text-sm">상단 콘텐츠</p>
          <Separator />
          <p className="text-sm">하단 콘텐츠</p>
        </div>
        <div className="mt-4 flex h-5 items-center space-x-4 text-sm">
          <span>홈</span>
          <Separator orientation="vertical" />
          <span>소개</span>
          <Separator orientation="vertical" />
          <span>연락처</span>
        </div>
      </section>

      <Separator />

      {/* ScrollArea */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">ScrollArea</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          스크롤 가능한 영역을 제공하는 컴포넌트입니다.
        </p>
        <ScrollArea className="h-48 max-w-md rounded-md border p-4">
          <div className="space-y-3">
            {sampleItems.map((item) => (
              <div key={item.id}>
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
                {item.id < sampleItems.length && (
                  <Separator className="mt-3" />
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </section>
    </div>
  );
}
