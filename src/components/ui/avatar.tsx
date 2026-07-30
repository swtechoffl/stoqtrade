import { cn } from "@/lib/utils";

const gradients = [
  "from-[#00C896] to-[#38BDF8]",
  "from-[#38BDF8] to-[#6366F1]",
  "from-[#FBBF24] to-[#FB7185]",
  "from-[#A78BFA] to-[#38BDF8]",
  "from-[#00C896] to-[#FBBF24]",
  "from-[#FB7185] to-[#A78BFA]",
];

function hashName(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return Math.abs(hash);
}

export function Avatar({
  name,
  size = 56,
  className,
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const gradient = gradients[hashName(name) % gradients.length];

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-gradient-to-br font-bold text-white shrink-0 ring-4 ring-surface",
        gradient,
        className
      )}
      style={{ width: size, height: size, fontSize: size * 0.36 }}
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}
