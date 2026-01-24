import { z } from "zod";

export const gearSchema = z.object({
  name: z.string().min(2, "Название слишком короткое"),
  price: z.number().positive("Цена должна быть больше нуля"),
  category: z.string().min(1, "Выбери категорию"),
});
