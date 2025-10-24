"use client";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, Clock, MapPin, Scissors } from "lucide-react";
import PageShell from "../../components/PageShell";
import { Card } from "../../components/Card";
import { RatingStars } from "../../components/RatingStars";
import { DUMMY_BARBERS, timeSlotsByDay } from "../../data/barbers";

export default function BarberAvailabilityPage() {
  const { id } = useParams();
  const router = useRouter();
  const barber = DUMMY_BARBERS.find((b) => b.id === id)!;

  return (
    <PageShell title={barber.name} onBack={() => router.push("/search")}>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Card className="overflow-hidden">
          <img src={barber.image} alt="barber" className="h-40 w-full object-cover" />
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-xl font-semibold flex items-center gap-2">
                  <Scissors className="h-5 w-5 text-indigo-300" />
                  {barber.name}
                </h3>
                <div className="mt-1 flex items-center gap-3 text-sm text-white/70">
                  <RatingStars rating={barber.rating} />
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-4 w-4" /> {barber.distance} mi
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-white/70">Price</p>
                <p className="font-semibold">{barber.price}</p>
              </div>
            </div>
          </div>
        </Card>

        <h4 className="mt-6 mb-2 flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-white/70">
          <Calendar className="h-4 w-4" /> Choose a time
        </h4>

        <div className="space-y-4">
          {Object.entries(timeSlotsByDay).map(([day, slots]) => (
            <Card key={day} className="p-4">
              <div className="mb-2 flex items-center gap-2 text-white/80">
                <Clock className="h-4 w-4" />
                <span className="text-sm font-medium">{day}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {slots.map((t) => (
                  <button
                    key={t}
                    className="rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm hover:bg-indigo-500 hover:border-indigo-400 hover:text-white active:scale-95 transition"
                    onClick={() => alert(`Booked ${barber.name} at ${t}`)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </motion.div>
    </PageShell>
  );
}