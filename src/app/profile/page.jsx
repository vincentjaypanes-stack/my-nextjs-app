"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const [email, setEmail] = useState("vincent@example.com");
  const router = useRouter();

  useEffect(() => {
    const savedEmail = localStorage.getItem("userEmail");
    if (savedEmail) {
      setEmail(savedEmail);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("userEmail");
    router.push("/login");
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-950 p-4 text-white">
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl" />

      <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">
        {/* Avatar & Name */}
        <div className="flex flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-500 to-cyan-400 text-3xl font-bold shadow-lg shadow-cyan-500/20">
            VP
          </div>
          <h1 className="mt-4 text-2xl font-bold tracking-tight">
            Vincent Jay Panes
          </h1>
          <p className="text-sm text-cyan-400">{email}</p>
          <span className="mt-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
            Active Student • Seatwork 4
          </span>
        </div>

        {/* Profile Info Cards */}
        <div className="mt-8 space-y-3">
          <div className="flex justify-between rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm">
            <span className="text-slate-400">Role</span>
            <span className="font-medium">Full-Stack Developer</span>
          </div>
          <div className="flex justify-between rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm">
            <span className="text-slate-400">Framework</span>
            <span className="font-medium">Next.js + Tailwind CSS</span>
          </div>
          <div className="flex justify-between rounded-xl border border-white/10 bg-slate-900/60 px-4 py-3 text-sm">
            <span className="text-slate-400">Deployment</span>
            <span className="font-medium">Vercel Cloud</span>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="mt-8 w-full rounded-xl border border-rose-500/30 bg-rose-500/10 py-3 text-sm font-semibold text-rose-400 transition hover:bg-rose-500/20"
        >
          Sign Out
        </button>
      </div>
    </main>
  );
}
