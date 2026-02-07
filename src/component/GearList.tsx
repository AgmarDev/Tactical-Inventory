"use client";

import { useEffect } from "react";
import { deleteGear } from "@/app/actions";
import { useInventoryStore } from "@/store/useInventoryStore";

type GearItem = {
  id: string;
  name: string;
  price: number;
  category: string;
};

interface GearListProps {
  initialItems: GearItem[];
}

export default function GearList({ initialItems }: GearListProps) {
  const setItems = useInventoryStore((state) => state.setItems);
  const setCategory = useInventoryStore((state) => state.setCategory);
  const activeCategory = useInventoryStore((state) => state.activeCategory);
  const getFilteredItems = useInventoryStore((state) => state.getFilteredItems);

  useEffect(() => {
    if (initialItems) {
      setItems(initialItems);
    }
  }, [initialItems, setItems]);

  const filteredItems = getFilteredItems();

  return (
    <div className="flex flex-col gap-6">
      <div className="flex gap-2">
        {["All", "Firearms", "Gear", "Tech"].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-3 py-1 flex  text-[10px] font-mono border transition ma${
              activeCategory === cat
                ? "border-orange-600 text-orange-500 bg-orange-600/5"
                : "border-zinc-800 text-zinc-500 hover:border-zinc-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid gap-4">
        {filteredItems.map((item: GearItem) => (
          <div
            key={item.id}
            className="bg-zinc-900 p-4 rounded border border-zinc-800 flex justify-between items-center group"
          >
            <div>
              <p className="font-bold text-lg group-hover:text-orange-500 transition-colors">
                {item.name}
              </p>
              <p className="text-zinc-500 text-[10px] uppercase font-mono tracking-widest">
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
                  className="text-zinc-700 hover:text-red-500 transition-colors px-2"
                >
                  ✕
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
