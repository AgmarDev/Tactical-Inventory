"use client";

import { useEffect } from "react";
import { deleteGear } from "@/app/actions";
import { useInventoryStore } from "@/store/useInventoryStore";
import { GearItem } from "@prisma/client";

interface GearListProps {
  initialItems: GearItem[];
}
export default function GearList({ initialItems }: GearListProps) {
  const { items, setItems, getFilteredItems } = useInventoryStore();

  useEffect(() => {
    setItems(initialItems);
  }, [initialItems, setItems]);

  const filteredItems = getFilteredItems();

  return (
    <div className="flex flex-col gap-4">
      {filteredItems.map((item) => (
        <div
          key={item.id}
          className="bg-zinc-900 p-4 rounded border border-zinc-800 flex justify-between items-center hover:border-zinc-600 transition"
        >
          <div>
            <p className="font-bold text-lg leading-tight">{item.name}</p>
            <p className="text-zinc-500 text-xs uppercase tracking-widest">
              {item.category}
            </p>
          </div>
          <div className="flex items-center gap-6">
            <p className="text-orange-500 font-mono text-xl font-bold">
              ${item.price}
            </p>
            <form action={() => deleteGear(item.id)}>
              <button
                type="submit"
                className="text-zinc-500 hover:text-red-500 transition px-2 font-bold"
              >
                ✕
              </button>
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}
