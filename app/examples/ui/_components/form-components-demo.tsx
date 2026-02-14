"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export function FormComponentsDemo() {
  const [switchOn, setSwitchOn] = useState(false);
  const [checked, setChecked] = useState(false);

  return (
    <div className="space-y-8">
      {/* Button */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Button</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          6가지 variant를 지원하는 버튼 컴포넌트입니다.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="link">Link</Button>
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button disabled>비활성</Button>
        </div>
      </section>

      <Separator />

      {/* Input */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Input</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          텍스트, 이메일, 비밀번호 등 다양한 입력 타입을 지원합니다.
        </p>
        <div className="grid max-w-sm gap-3">
          <div>
            <Label htmlFor="demo-text">텍스트</Label>
            <Input id="demo-text" placeholder="텍스트를 입력하세요" />
          </div>
          <div>
            <Label htmlFor="demo-email">이메일</Label>
            <Input id="demo-email" type="email" placeholder="name@example.com" />
          </div>
          <div>
            <Label htmlFor="demo-disabled">비활성</Label>
            <Input id="demo-disabled" disabled placeholder="비활성 상태" />
          </div>
        </div>
      </section>

      <Separator />

      {/* Textarea */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Textarea</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          여러 줄의 텍스트를 입력할 수 있는 컴포넌트입니다.
        </p>
        <div className="max-w-sm">
          <Label htmlFor="demo-textarea">메시지</Label>
          <Textarea id="demo-textarea" placeholder="메시지를 입력하세요" />
        </div>
      </section>

      <Separator />

      {/* Select */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Select</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          드롭다운 선택 컴포넌트입니다.
        </p>
        <div className="max-w-sm">
          <Label>과일 선택</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="과일을 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="apple">사과</SelectItem>
              <SelectItem value="banana">바나나</SelectItem>
              <SelectItem value="grape">포도</SelectItem>
              <SelectItem value="orange">오렌지</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </section>

      <Separator />

      {/* Checkbox */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Checkbox</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          체크박스로 옵션을 선택할 수 있습니다.
        </p>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="demo-checkbox"
            checked={checked}
            onCheckedChange={(v) => setChecked(v === true)}
          />
          <Label htmlFor="demo-checkbox">
            이용약관에 동의합니다 {checked ? "(동의함)" : "(미동의)"}
          </Label>
        </div>
      </section>

      <Separator />

      {/* Switch */}
      <section>
        <h3 className="mb-2 text-lg font-semibold">Switch</h3>
        <p className="mb-4 text-sm text-muted-foreground">
          토글 스위치로 설정을 켜고 끌 수 있습니다.
        </p>
        <div className="flex items-center space-x-2">
          <Switch
            id="demo-switch"
            checked={switchOn}
            onCheckedChange={setSwitchOn}
          />
          <Label htmlFor="demo-switch">
            알림 {switchOn ? "켜짐" : "꺼짐"}
          </Label>
        </div>
      </section>
    </div>
  );
}
