import { z } from 'zod'

export const credentialsSchema = z.object({
  email: z.string().trim().pipe(z.email("Email manzil noto'g'ri")),
  password: z
    .string()
    .min(8, "Parol kamida 8 ta belgidan iborat bo'lsin")
    .max(72, "Parol 72 ta belgidan oshmasin"),
})

export type Credentials = z.infer<typeof credentialsSchema>

export const codeSchema = z.object({
  code: z
    .string()
    .trim()
    .regex(/^\d{6}$/, '6 xonali kodni kiriting'),
})

export type CodeForm = z.infer<typeof codeSchema>
