import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function StarRating({
  rating,
  showValue = true,
  size = 15,
  className,
}: {
  rating: number;
  showValue?: boolean;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1", className)} role="img" aria-label={`Rated ${rating} out of 5`}>
      <div className="flex items-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i + 1 <= Math.floor(rating);
          const half = !filled && i < rating;
          return (
            <span key={i} className="relative inline-block" style={{ width: size, height: size }}>
              <Star size={size} className="absolute inset-0 text-amber-400/30" />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: filled ? "100%" : half ? "50%" : "0%" }}
              >
                <Star size={size} className="text-amber-400 fill-amber-400" />
              </span>
            </span>
          );
        })}
      </div>
      {showValue && <span className="text-sm font-semibold text-foreground">{rating.toFixed(1)}</span>}
    </div>
  );
}
