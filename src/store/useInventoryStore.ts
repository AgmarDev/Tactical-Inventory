import { create } from "zustand";

interface GearItem {
  id: string;
  name: string;
  price: number;
  category: string;
}

interface InventoryStore {
  items: GearItem[];
  activeCategory: string;
  setItems: (items: GearItem[]) => void;
  setCategory: (category: string) => void;
  getFilteredItems: () => GearItem[];
}

export const useInventoryStore = create<InventoryStore>((set, get) => ({
  items: [],
  activeCategory: "All",

  setItems: (newItems) => set({ items: newItems }),

  setCategory: (category) => set({ activeCategory: category }),

  getFilteredItems: () => {
    const { items, activeCategory } = get();
    if (activeCategory === "All") return items;
    return items.filter((item) => item.category === activeCategory);
  },
}));
