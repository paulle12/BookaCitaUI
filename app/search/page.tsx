"use client";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, MapPin } from "lucide-react";
import PageShell from "../components/PageShell";
import { Card } from "../components/Card";
import { Tag } from "../components/Tag";
import { RatingStars } from "../components/RatingStars";
import { DUMMY_BARBERS } from "../data/barbers";
import { useRouter } from "next/navigation";

export default function SearchPage() {
  const [q, setQ] = useState("");
  const router = useRouter();

  const results = useMemo(() => {
    if (!q) return DUMMY_BARBERS;
    return DUMMY_BARBERS.filter((b) =>
      b.name.toLowerCase().includes(q.toLowerCase())
    );
  }, [q]);

  return (
    <PageShell title="Search barbers" onBack={() => router.push("/")}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="relative mb-4">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Try ‘fade’, ‘beard’, or a shop name…"
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-10 text-sm placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <Search className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-white/50" />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {results.map((b) => (
            <Card key={b.id} className="overflow-hidden">
              <div className="flex gap-3 p-3">
                <img
                  src={b.image}
                  alt="barber"
                  className="h-20 w-24 rounded-xl object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">{b.name}</h3>
                    <span className="text-xs text-white/70">{b.price}</span>
                  </div>
                  <div className="mt-1 flex items-center justify-between">
                    <RatingStars rating={b.rating} />
                    <span className="text-xs text-white/60">
                      {b.reviews} reviews
                    </span>
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-white/70">
                    <MapPin className="h-4 w-4" /> {b.distance} mi
                  </div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {b.specialties.map((s) => (
                      <Tag key={s}>{s}</Tag>
                    ))}
                  </div>
                </div>
              </div>
              <div className="px-3 pb-3">
                <button
                  onClick={() => router.push(`/barber/${b.id}`)}
                  className="w-full rounded-xl bg-indigo-500 px-4 py-2 text-sm font-semibold hover:bg-indigo-400 active:scale-95 transition"
                >
                  Book now
                </button>
              </div>
            </Card>
          ))}
        </div>
      </motion.div>
    </PageShell>
  );
}