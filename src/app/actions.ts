"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function addGear(formData: FormData) {
  const session = await auth();

  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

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
      userId: session.user.id,
    },
  });

  revalidatePath("/");
}
export async function deleteGear(id: string) {
  await db.gearItem.delete({
    where: { id },
  });

  revalidatePath("/");
}
