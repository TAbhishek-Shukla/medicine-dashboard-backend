import { z } from "zod";

export const loginSchema = z.object({
  body: z.object({
    email: z.string().email(),
    password: z.string().min(6),
  }),
});

export const paginationSchema = z.object({
  query: z.object({
    page: z.coerce.number().int().min(1).optional().default(1),
    limit: z.coerce.number().int().min(1).max(100).optional().default(10),
    q: z.string().optional(),
    status: z.enum(["Pending", "Delivered", "Cancelled"]).optional(),
  }),
});

export const createMedicineSchema = z.object({
  body: z.object({
    name: z.string().min(2).max(120),
    description: z.string().max(1000).optional().default(""),
    manufacturer: z.string().max(120).optional(),
    mfgDate: z.coerce.date(),
    expDate: z.coerce.date(),
    stock: z.coerce.number().int().min(0),
    price: z.coerce.number().min(0),
  }),
});

export const updateMedicineSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    name: z.string().min(2).max(120).optional(),
    description: z.string().max(1000).optional(),
    manufacturer: z.string().max(120).optional(),
    mfgDate: z.coerce.date().optional(),
    expDate: z.coerce.date().optional(),
    stock: z.coerce.number().int().min(0).optional(),
    price: z.coerce.number().min(0).optional(),
  }),
});

export const idParamSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
});

export const updateOrderStatusSchema = z.object({
  params: z.object({ id: z.string().min(1) }),
  body: z.object({
    status: z.enum(["Pending", "Delivered", "Cancelled"]),
  }),
});

export const createOrderSchema = z.object({
  body: z.object({
    user: z.object({
      name: z.string().min(2),
      email: z.string().email(),
      address: z.string().min(5),
    }),
    medicines: z
      .array(
        z.object({
          medicine: z.string().min(1),
          quantity: z.coerce.number().int().min(1),
        })
      )
      .min(1),
    totalAmount: z.coerce.number().min(0).optional(),
    status: z
      .enum(["Pending", "Delivered", "Cancelled"])
      .optional()
      .default("Pending"),
    orderDate: z.coerce.date().optional(),
    adminUpdate: z.string().optional().default("Awaiting confirmation"),
  }),
});
