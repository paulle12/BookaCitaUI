import { Star } from "lucide-react";

export const RatingStars = ({ rating }: { rating: number }) => {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < full
              ? "fill-yellow-400 text-yellow-400"
              : half && i === full
              ? "fill-yellow-400/60 text-yellow-400/60"
              : "text-white/30"
          }`}
        />
      ))}
      <span className="ml-1 text-xs text-white/70">{rating.toFixed(1)}</span>
    </div>
  );
};