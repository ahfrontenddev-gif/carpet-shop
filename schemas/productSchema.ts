import { z } from "zod";

export const productSchema = z.object({
  $id: z.string(),

  name: z.string(),
  slug: z.string(),
  price: z.number(),

  img: z.string(),

  category: z.string().nullable(),
  description: z.string().nullable(),

  stock: z.number().nullable(),
  size: z.string().nullable(),
  color: z.string().nullable(),

  images: z.array(z.string()),

  discount: z.number().nullable(),

  salesCount: z.number().int().nonnegative().default(0),
});
