import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-display font-extrabold text-xl tracking-tight text-foreground", className)}>
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="url(#stoq-grad)" />
        <path
          d="M8 20.5L13 14.5L17.5 18.5L24 9.5"
          stroke="white"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M18.5 9.5H24V15" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <defs>
          <linearGradient id="stoq-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#00C896" />
            <stop offset="1" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
      </svg>
      Stoqtrade
    </span>
  );
}
