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
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { contactSchema, type ContactFormValues } from "@/lib/validations/examples";

export function ContactForm() {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
    mode: "onChange",
  });

  const watchedValues = useWatch({ control: form.control });
  const { errors, isDirty, isValid } = form.formState;

  function onSubmit(data: ContactFormValues) {
    toast.success("문의가 제출되었습니다", {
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
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>이름</FormLabel>
                  <FormControl>
                    <Input placeholder="이름을 입력하세요" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>이메일</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="name@example.com" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="subject"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>주제</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="주제를 선택하세요" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="general">일반 문의</SelectItem>
                      <SelectItem value="bug">버그 리포트</SelectItem>
                      <SelectItem value="feature">기능 요청</SelectItem>
                      <SelectItem value="support">기술 지원</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>메시지</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="메시지를 입력하세요 (최소 10자)"
                      className="min-h-[120px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex gap-3">
              <Button type="submit">제출</Button>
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
