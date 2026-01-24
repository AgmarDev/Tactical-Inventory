"use server";

import { auth } from "@/auth";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { gearSchema } from "@/lib/schema";

export async function addGear(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthorized");

  const rawData = {
    name: formData.get("name"),
    price: Number(formData.get("price")),
    category: formData.get("category"),
  };

  const validated = gearSchema.safeParse(rawData);

  if (!validated.success) {
    console.error(validated.error.flatten());
    return { error: "Invalid data" };
  }

  await db.gearItem.create({
    data: {
      ...validated.data,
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
