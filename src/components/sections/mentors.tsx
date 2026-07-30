import { BadgeCheck, Briefcase } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/glass-card";
import { Avatar } from "@/components/ui/avatar";
import { Reveal } from "@/components/ui/reveal";

const mentors = [
  {
    name: "Meera Iyer",
    role: "Head of Technical Analysis",
    expertise: ["Chart Patterns", "Price Action", "Futures"],
    experience: "14 yrs",
    quote: "I teach traders to read the chart before they touch a single indicator.",
  },
  {
    name: "Rohan Verma",
    role: "Derivatives Strategist",
    expertise: ["Options", "Volatility", "Hedging"],
    experience: "11 yrs",
    quote: "Options aren't risky — undefined risk management is.",
  },
  {
    name: "Ananya Rao",
    role: "Portfolio Risk Lead",
    expertise: ["Position Sizing", "Risk Models", "Psychology"],
    experience: "16 yrs",
    quote: "Every profitable trader I know is a risk manager first.",
  },
  {
    name: "Arjun Mehta",
    role: "Quant & Automation Lead",
    expertise: ["Algo Trading", "Backtesting", "Python"],
    experience: "9 yrs",
    quote: "If you can't backtest it, you don't understand it yet.",
  },
];

export function Mentors() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Meet your mentors"
          title="Taught by traders who've actually done it"
          description="Every instructor at Stoqtrade has spent a decade or more in the market — trading their own capital before ever teaching a lesson."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {mentors.map((mentor, i) => (
            <Reveal key={mentor.name} delay={i * 0.08}>
              <SurfaceCard className="group relative h-full p-6 hover:-translate-y-1.5 hover:border-primary/30">
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <Avatar name={mentor.name} size={84} className="text-2xl" />
                    <span className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-surface">
                      <BadgeCheck size={14} />
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-foreground">{mentor.name}</h3>
                  <p className="text-sm text-muted">{mentor.role}</p>

                  <p className="mt-4 text-sm italic text-muted">&ldquo;{mentor.quote}&rdquo;</p>

                  <div className="mt-5 flex flex-wrap justify-center gap-1.5">
                    {mentor.expertise.map((tag) => (
                      <span key={tag} className="rounded-full bg-surface-muted px-2.5 py-1 text-[11px] font-medium text-foreground">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex w-full flex-col items-center gap-1 border-t border-border-soft pt-4">
                    <span className="flex items-center gap-1 text-xs text-muted"><Briefcase size={12} /> Experience</span>
                    <span className="font-display text-sm font-bold text-foreground">{mentor.experience}</span>
                  </div>
                </div>
              </SurfaceCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
