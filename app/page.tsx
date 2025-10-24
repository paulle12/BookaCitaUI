"use client";
import { motion } from "framer-motion";
import { Search, Scissors } from "lucide-react";
import PageShell from "./components/PageShell";
import { Card } from "./components/Card";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <PageShell title="Discover barbers nearby">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="overflow-hidden">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1611313151697-d626e818dddf?q=80&w=1600&auto=format&fit=crop"
              alt="Barber shop"
              className="h-44 w-full object-cover md:h-64"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/20 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <h2 className="text-2xl md:text-3xl font-bold">
                Book a fresh cut, fast.
              </h2>
              <p className="text-white/80 mt-1 md:mt-2">
                Find top-rated barbers, compare availability, and lock a time in
                seconds.
              </p>
              <button
                onClick={() => router.push("/search")}
                className="mt-3 inline-flex items-center justify-center rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold hover:bg-indigo-400 active:scale-95 transition"
              >
                <Search className="mr-2 h-4 w-4" />
                Start searching
              </button>
            </div>
          </div>
        </Card>
      </motion.div>
    </PageShell>
  );
}