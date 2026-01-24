import { db } from "@/lib/db";
import { addGear } from "./actions";

export default async function Home() {
  const gear = await db.gearItem.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 tracking-tighter uppercase border-b border-zinc-800 pb-4">
          Tactical Inventory
        </h1>
        {/* Adding form */}
        <form
          action={addGear}
          className="flex flex-col gap-4 mb-12 bg-zinc-900 p-6 rounded-lg border border-zinc-800"
        >
          <input
            name="name"
            placeholder="Item Name (e.g. Spear MCX)"
            className="bg-zinc-800 p-2 rounded border border-zinc-700 outline-none focus:border-orange-500 transition"
            required
          />
          <div className="flex gap-4">
            <input
              name="price"
              type="number"
              placeholder="Price ($)"
              className="bg-zinc-800 p-2 rounded border border-zinc-700 outline-none focus:border-orange-500 flex-1"
              required
            />
            <select
              name="category"
              className="bg-zinc-800 p-2 rounded border border-zinc-700 outline-none"
            >
              <option value="Firearms">Firearms</option>
              <option value="Gear">Gear</option>
              <option value="Tech">Tech</option>
            </select>
          </div>
          <button
            type="submit"
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 rounded transition"
          >
            ADD TO ARSENAL
          </button>
        </form>
        {/* Items List */}
        <div className="grid gap-4">
          {gear.map((item: any) => (
            <div
              key={item.id}
              className="bg-zinc-900 p-4 rounded border border-zinc-800 flex justify-between items-center"
            >
              <div>
                <p className="font-bold text-lg">{item.name}</p>
                <p className="text-zinc-500 text-sm">{item.category}</p>
              </div>
              <p className="text-orange-500 font-mono text-xl">${item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
