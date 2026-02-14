"use client";

import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { settingsSchema, type SettingsFormValues } from "@/lib/validations/examples";

export function SettingsForm() {
  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      username: "",
      bio: "",
      language: "",
      notifications: true,
      marketing: false,
      theme: "",
    },
    mode: "onChange",
  });

  const watchedValues = useWatch({ control: form.control });
  const { errors, isDirty, isValid } = form.formState;

  function onSubmit(data: SettingsFormValues) {
    toast.success("설정이 저장되었습니다", {
      description: JSON.stringify(data, null, 2),
    });
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {/* 폼 영역 */}
      <div>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>사용자명</FormLabel>
                  <FormControl>
                    <Input placeholder="username" {...field} />
                  </FormControl>
                  <FormDescription>
                    영문, 숫자, 밑줄만 사용할 수 있습니다.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="bio"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>자기소개</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="자기소개를 입력하세요"
                      className="min-h-[80px]"
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    최대 200자까지 입력할 수 있습니다.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="language"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>언어</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="언어를 선택하세요" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="ko">한국어</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                      <SelectItem value="ja">日本語</SelectItem>
                      <SelectItem value="zh">中文</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="theme"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>테마</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="테마를 선택하세요" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="light">라이트</SelectItem>
                      <SelectItem value="dark">다크</SelectItem>
                      <SelectItem value="system">시스템</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notifications"
              render={({ field }) => (
                <FormItem className="flex items-center justify-between rounded-lg border p-3">
                  <div className="space-y-0.5">
                    <FormLabel>알림</FormLabel>
                    <FormDescription>
                      이메일 알림을 받습니다.
                    </FormDescription>
                  </div>
                  <FormControl>
                    <Switch
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="marketing"
              render={({ field }) => (
                <FormItem className="flex items-start space-x-3 space-y-0 rounded-lg border p-3">
                  <FormControl>
                    <Checkbox
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>마케팅 수신 동의</FormLabel>
                    <FormDescription>
                      프로모션 및 이벤트 정보를 받습니다.
                    </FormDescription>
                  </div>
                </FormItem>
              )}
            />
            <div className="flex gap-3">
              <Button type="submit">저장</Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => form.reset()}
              >
                초기화
              </Button>
            </div>
          </form>
        </Form>
      </div>

      {/* 상태 패널 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">폼 상태 (실시간)</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px]">
            <div className="space-y-3 text-sm">
              <div>
                <span className="font-medium">isDirty: </span>
                <span className={isDirty ? "text-green-600" : "text-muted-foreground"}>
                  {String(isDirty)}
                </span>
              </div>
              <div>
                <span className="font-medium">isValid: </span>
                <span className={isValid ? "text-green-600" : "text-destructive"}>
                  {String(isValid)}
                </span>
              </div>
              <div>
                <p className="mb-1 font-medium">values:</p>
                <pre className="rounded-md bg-muted p-3 text-xs">
                  {JSON.stringify(watchedValues, null, 2)}
                </pre>
              </div>
              <div>
                <p className="mb-1 font-medium">errors:</p>
                <pre className="rounded-md bg-muted p-3 text-xs">
                  {Object.keys(errors).length > 0
                    ? JSON.stringify(
                        Object.fromEntries(
                          Object.entries(errors).map(([key, err]) => [
                            key,
                            err?.message,
                          ])
                        ),
                        null,
                        2
                      )
                    : "{}"}
                </pre>
              </div>
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  );
}
