"use client";
import { ChevronLeft, Scissors } from "lucide-react";
import React from "react";

export default function PageShell({
  title,
  onBack,
  children
}: {
  title?: string;
  onBack?: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white">
      <div className="mx-auto max-w-md md:max-w-3xl lg:max-w-5xl">
        <header className="sticky top-0 z-10 backdrop-blur supports-[backdrop-filter]:bg-slate-900/70 bg-slate-900/80 border-b border-white/10">
          <div className="flex items-center gap-3 px-4 py-3 md:px-6">
            {onBack ? (
              <button
                aria-label="Go back"
                onClick={onBack}
                className="rounded-full p-2 hover:bg-white/10 active:scale-95 transition"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            ) : (
              <div className="h-9 w-9 rounded-full bg-white/10 grid place-items-center">
                <Scissors className="h-5 w-5" />
              </div>
            )}
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">
                Barber Booker
              </p>
              <h1 className="text-lg font-semibold">{title ?? ""}</h1>
            </div>
          </div>
        </header>
        <main className="px-4 py-4 md:px-6 md:py-8">{children}</main>
      </div>
    </div>
  );
}