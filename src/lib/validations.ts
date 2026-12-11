import { z } from "zod";

export const productCategorySchema = z.enum([
  "SOURCE_CODE",
  "ACCOUNT",
  "COURSE",
  "SERVICE",
]);

export const createProductSchema = z.object({
  title: z.string().min(2, "សូមបញ្ចូលឈ្មោះផលិតផលយ៉ាងតិច ២ តួអក្សរ"),
  slug: z.string().min(2).optional(),
  description: z.string().min(10, "សូមបញ្ចូលការពិពណ៌នាយ៉ាងតិច ១០ តួអក្សរ"),
  priceUsd: z.coerce.number().min(0, "តម្លៃមិនអាចតូចជាង 0 ទេ"),
  category: productCategorySchema,
  imageUrl: z.string().min(1, "សូមបញ្ចូលតំណរូបភាព"),
  demoUrl: z.string().optional().nullable(),
  deliveryContent: z.string().default(""),
  deliveryFilePath: z.string().optional().nullable(),
  deliveryFileName: z.string().optional().nullable(),
  stock: z.coerce.number().int().min(0).default(10),
  buildStatus: z
    .enum(["CREATED", "IN_PROGRESS", "NOT_OPEN", "NOT_CREATED"])
    .default("CREATED"),
  isActive: z.boolean().default(true),
});

export const updateProductSchema = createProductSchema.partial();

export const createOrderSchema = z.object({
  customerName: z.string().optional().default("អតិថិជន KHQR"),
  customerTelegram: z.string().optional().default("KHQR Instant"),
  customerGmail: z.string().optional().default(""),
  receiptImageUrl: z.string().optional().default(""),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.coerce.number().int().min(1).max(50),
      })
    )
    .min(1, "សូមជ្រើសរើសផលិតផលយ៉ាងតិច ១ មុខ"),
});

export const updateOrderStatusSchema = z.object({
  paymentStatus: z.enum(["PENDING", "APPROVED", "REJECTED"]),
});

export const createCustomRequestSchema = z.object({
  customerName: z.string().min(2, "សូមបញ្ចូលឈ្មោះរបស់អ្នក"),
  telegramContact: z.string().min(2, "សូមបញ្ចូល Telegram ទំនាក់ទំនង"),
  serviceType: z.string().min(2, "សូមជ្រើសរើសប្រភេទសេវាកម្ម"),
  budget: z.string().min(1, "សូមបញ្ចូលថវិកាប៉ាន់ស្មាន"),
  details: z.string().min(10, "សូមពិពណ៌នាតម្រូវការរបស់អ្នកយ៉ាងតិច ១០ តួអក្សរ"),
});

export const updateCustomRequestStatusSchema = z.object({
  status: z.enum(["NEW", "IN_PROGRESS", "COMPLETED"]),
});

export const registerSchema = z.object({
  name: z.string().min(2, "សូមបញ្ចូលឈ្មោះរបស់អ្នក"),
  email: z.string().email("អ៊ីមែលមិនត្រឹមត្រូវ"),
  password: z.string().min(6, "ពាក្យសម្ងាត់ត្រូវមានយ៉ាងតិច ៦ តួអក្សរ"),
  telegramUsername: z.string().optional(),
});
