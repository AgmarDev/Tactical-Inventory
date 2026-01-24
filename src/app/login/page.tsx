import { signIn } from "@/auth";

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-zinc-950 flex items-center justify-center">
      <div className="bg-zinc-900 p-8 rounded-2xl border border-zinc-800 w-full max-w-sm text-center">
        <h1 className="text-2xl font-black uppercase tracking-tighter italic text-white mb-6">
          Tactical <span className="text-orange-600">Access</span>
        </h1>

        <form
          action={async () => {
            "use server";
            await signIn("github", { redirectTo: "/" });
          }}
        >
          <button className="w-full bg-white text-black font-bold py-3 rounded-lg hover:bg-zinc-200 transition">
            CONTINUE WITH GITHUB
          </button>
        </form>
      </div>
    </main>
  );
}
