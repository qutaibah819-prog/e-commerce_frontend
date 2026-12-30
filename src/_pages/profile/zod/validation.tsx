import z from 'zod'
export const profileSchema = z.object({
  username: z
    .string()
    .min(3, 'اسم المستخدم يجب أن يكون 3 أحرف على الأقل')
    .max(30, 'اسم المستخدم طويل جداً'),
  email: z
    .string()
    .email('يرجى إدخال بريد إلكتروني صحيح'),
  phone: z
    .string()
    .regex(/^[0-9+\-\s]{7,15}$/, 'رقم الهاتف غير صالح')
    .nullable()
    .optional()
    .or(z.literal('')),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;