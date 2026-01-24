"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function addGear(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthorized");
  }

  await db.gearItem.create({
    data: {
      name: formData.get("name") as string,
      price: parseFloat(formData.get("price") as string),
      category: formData.get("category") as string,
      userId: session.user.id,
    },
  });

  revalidatePath("/");
}
export async function deleteGear(id: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  await db.gearItem.delete({
    where: {
      id,
      userId: session.user.id,
    },
  });

  revalidatePath("/");
}
