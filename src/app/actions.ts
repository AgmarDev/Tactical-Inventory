"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function addGear(formData: FormData) {
  const name = formData.get("name") as string;
  const price = parseFloat(formData.get("price") as string);
  const category = formData.get("category") as string;

  if (!name || isNaN(price)) return;

  await db.gearItem.create({
    data: {
      name,
      price,
      category,
      status: "WISH",
    },
  });

  revalidatePath("/");
}
