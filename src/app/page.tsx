import { db } from "@/lib/db";
import { auth, signOut } from "@/auth";
import { addGear } from "./actions";
import { redirect } from "next/navigation";

export default async function Home() {
  const session = await auth();

  if (!session) redirect("/login");

  const gear = await db.gearItem.findMany({
    where: { userId: session.user?.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8 border-b border-zinc-800 pb-4">
          <h1 className="text-3xl font-bold tracking-tighter uppercase">
            Tactical Inventory
          </h1>

          <form
            action={async () => {
              "use server";
              await signOut({ redirectTo: "/login" });
            }}
          >
            <button
              type="submit"
              className="text-xs bg-zinc-800 px-3 py-1 rounded"
            >
              LOGOUT
            </button>
          </form>
        </div>

        <form
          action={addGear}
          className="flex flex-col gap-4 mb-12 bg-zinc-900 p-6 rounded-lg border border-zinc-800 shadow-xl"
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
              className="bg-zinc-800 p-2 rounded border border-zinc-700 outline-none text-zinc-400"
            >
              <option value="Firearms">Firearms</option>
              <option value="Gear">Gear</option>
              <option value="Tech">Tech</option>
            </select>
          </div>
          <button
            type="submit"
            className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-2 rounded transition uppercase tracking-wider"
          >
            Add to Arsenal
          </button>
        </form>

        <div className="grid gap-4">
          {gear.length === 0 && (
            <p className="text-zinc-600 italic text-center">
              Your arsenal is empty.
            </p>
          )}
          {gear.map((item) => (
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
              <p className="text-orange-500 font-mono text-xl font-bold">
                ${item.price}
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
