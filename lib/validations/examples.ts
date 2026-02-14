import { z } from "zod";

// 문의 폼 스키마
export const contactSchema = z.object({
  name: z
    .string()
    .min(1, "이름을 입력해주세요.")
    .max(50, "이름은 최대 50자까지 가능합니다."),
  email: z
    .string()
    .min(1, "이메일을 입력해주세요.")
    .email("올바른 이메일 형식이 아닙니다."),
  subject: z
    .string()
    .min(1, "주제를 선택해주세요."),
  message: z
    .string()
    .min(10, "메시지는 최소 10자 이상 입력해주세요.")
    .max(500, "메시지는 최대 500자까지 가능합니다."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

// 설정 폼 스키마
export const settingsSchema = z.object({
  username: z
    .string()
    .min(2, "사용자명은 최소 2자 이상이어야 합니다.")
    .max(30, "사용자명은 최대 30자까지 가능합니다.")
    .regex(/^[a-zA-Z0-9_]+$/, "영문, 숫자, 밑줄만 사용할 수 있습니다."),
  bio: z
    .string()
    .max(200, "자기소개는 최대 200자까지 가능합니다.")
    .optional()
    .or(z.literal("")),
  language: z
    .string()
    .min(1, "언어를 선택해주세요."),
  notifications: z.boolean(),
  marketing: z.boolean(),
  theme: z
    .string()
    .min(1, "테마를 선택해주세요."),
});

export type SettingsFormValues = z.infer<typeof settingsSchema>;
