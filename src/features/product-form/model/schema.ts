import { z } from 'zod'

export const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_IMAGE_SIZE = 5 * 1024 * 1024

const imageSchema = z
  .instanceof(File, { error: 'Mahsulot rasmini tanlang' })
  .refine((file) => IMAGE_TYPES.includes(file.type), "Rasm JPG, PNG yoki WEBP formatida bo'lsin")
  .refine((file) => file.size <= MAX_IMAGE_SIZE, 'Rasm hajmi 5 MB dan oshmasin')

export const newProductSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nomi kamida 2 ta belgidan iborat bo'lsin")
    .max(120, 'Nomi 120 ta belgidan oshmasin'),
  description: z
    .string()
    .trim()
    .min(1, 'Tavsifni kiriting')
    .max(5000, 'Tavsif 5000 ta belgidan oshmasin'),
  price: z
    .string()
    .transform((value) => value.replace(/\s/g, ''))
    .pipe(z.string().regex(/^\d+$/, 'Narxni butun son bilan kiriting'))
    .transform(Number)
    .pipe(
      z
        .number()
        .min(1, "Narx 0 dan katta bo'lsin")
        .max(1_000_000_000, "Narx 1 milliard so'mdan oshmasin"),
    ),
  image: imageSchema,
})

/** When editing, leaving the image empty keeps the current one. */
export const existingProductSchema = newProductSchema.extend({ image: imageSchema.optional() })

export type ProductFormInput = z.input<typeof existingProductSchema>
export type ProductFormValues = z.output<typeof existingProductSchema>
