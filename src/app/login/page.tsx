import { db } from "@/lib/db";
import { auth, signOut } from "@/auth";
import { addGear } from "@/app/actions";

export default async function Home() {
  const session = await auth();

  const gear = await db.gearItem.findMany({
    where: { userId: session?.user?.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-100 p-8 font-sans">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8 border-b border-zinc-800 pb-4">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-tighter italic">
              Tactical <span className="text-orange-600">Inventory</span>
            </h1>
            <p className="text-zinc-500 text-xs">
              Operator: {session?.user?.name}
            </p>
          </div>

          <form
            action={async () => {
              "use server";
              await signOut();
            }}
          >
            <button className="text-xs bg-zinc-800 hover:bg-red-900/40 px-3 py-1 rounded transition">
              LOGOUT
            </button>
          </form>
        </div>

        {/* Form */}
        <form
          action={addGear}
          className="flex flex-col gap-4 mb-12 bg-zinc-900/50 p-6 rounded-xl border border-zinc-800"
        >
          <button
            type="submit"
            className="bg-orange-600 hover:bg-orange-700 font-bold py-2 rounded"
          >
            ADD TO ARSENAL
          </button>
        </form>

        {/* Goal list */}
        <div className="space-y-4">
          {gear.length === 0 && (
            <p className="text-zinc-600 text-center italic">
              No gear in arsenal yet...
            </p>
          )}
          {gear.map((item) => (
            <div
              key={item.id}
              className="bg-zinc-900 p-4 rounded-lg border border-zinc-800 flex justify-between items-center group"
            >
              <div>
                <p className="font-bold text-zinc-200">{item.name}</p>
                <p className="text-zinc-500 text-xs uppercase tracking-widest">
                  {item.category}
                </p>
              </div>
              <p className="text-orange-500 font-mono text-xl">${item.price}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
