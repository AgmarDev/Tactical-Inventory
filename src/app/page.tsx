import { db } from "@/lib/db";
import { auth, signOut } from "@/auth";
import { addGear, deleteGear } from "./actions";
import { redirect } from "next/navigation";
import TotalCount from "@/component/total-count";

export default async function Home() {
  const session = await auth();

  if (!session) redirect("/login");

  const gear = await db.gearItem.findMany({
    where: { userId: session.user?.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8">
      {/* Header */}
      <div className="max-w-2xl mx-auto">
        <div className="flex justify-between items-center mb-8 border-b border-zinc-800 pb-4">
          <div className="flex items-center gap-4">
            {session?.user?.image && (
              <img
                src={session.user.image}
                alt="Operator"
                className="w-10 h-10 rounded-full border border-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.3)]"
              />
            )}

            <div>
              <h1 className="text-xl font-black uppercase  italic leading-none">
                Tactical <span className="text-orange-600">Inventory</span>
              </h1>
              <p className="text-[10px] font-mono text-zinc-500  uppercase tracking-tighter">
                Status: Active / Operator: {session?.user?.name}
              </p>
            </div>
          </div>

          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <button
              type="submit"
              className="text-xs bg-zinc-800 hover:bg-red-900/40 px-3 py-1 rounded transition border border-zinc-700"
            >
              LOGOUT
            </button>
          </form>
        </div>

        {/* Main */}
        <form
          action={addGear}
          className="flex flex-col gap-4 mb-12 bg-zinc-900 p-6 rounded-lg border border-zinc-800 shadow-2xl"
        >
          <input
            name="name"
            placeholder="Item Name (e.g. Spear MCX)"
            className="w-full bg-zinc-800 p-3 rounded border border-zinc-700 outline-none focus:border-orange-500 text-zinc-200 transition"
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative">
              <input
                name="price"
                type="number"
                placeholder="Price ($)"
                className="w-full bg-zinc-800 p-3 rounded border border-zinc-700 outline-none focus:border-orange-500 text-zinc-200 transition appearance-none"
                required
              />
              <span className="absolute right-3 top-3 text-zinc-500">$</span>
            </div>

            <select
              name="category"
              className="w-full bg-zinc-800 p-3 rounded border border-zinc-700 outline-none text-zinc-300 focus:border-orange-500 transition cursor-pointer appearance-none"
            >
              <option value="Firearms">Firearms</option>
              <option value="Gear">Gear</option>
              <option value="Tech">Tech</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 hover:bg-orange-700 text-white font-black py-3 rounded-md transition-all active:scale-[0.98] uppercase tracking-widest shadow-lg shadow-orange-900/20"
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
              <div className="flex items-center gap-6">
                <p className="text-orange-500 font-mono text-xl font-bold">
                  ${item.price}
                </p>
                <form
                  action={async () => {
                    "use server";
                    await deleteGear(item.id);
                  }}
                >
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
      </div>
    </main>
  );
}
