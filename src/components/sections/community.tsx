import { MessagesSquare, Radio, CalendarDays, Users2, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/glass-card";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const items = [
  {
    icon: MessagesSquare,
    title: "Discord community",
    desc: "Traders sharing setups, reviewing trades, and holding each other accountable.",
    meta: "Active daily",
  },
  {
    icon: Radio,
    title: "Live sessions",
    desc: "Watch mentors trade live and ask questions in real time, three times a week.",
    meta: "3 sessions / week",
  },
  {
    icon: CalendarDays,
    title: "Webinars & events",
    desc: "Deep-dive workshops on earnings season, macro shifts, and new strategies.",
    meta: "Monthly workshops",
  },
  {
    icon: Users2,
    title: "Discussion forums",
    desc: "Searchable Q&A threads moderated by instructors — no question goes unanswered.",
    meta: "Moderated by instructors",
  },
];

const members = ["Ananya Rao", "Rahul Deshpande", "Kavya Nair", "Vikram Shah", "Priya Sharma"];

export function Community() {
  return (
    <section id="community" className="relative py-24 sm:py-32 bg-surface-muted/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Community"
          title="You won't learn to trade alone"
          description="Join a community built around accountability, not hype — real traders reviewing real decisions together."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {items.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <SurfaceCard className="h-full p-6 hover:-translate-y-1 hover:border-primary/30">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <item.icon size={20} />
                  </span>
                  <h3 className="mt-4 font-display font-bold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.desc}</p>
                  <p className="mt-4 text-xs font-semibold text-primary">{item.meta}</p>
                </SurfaceCard>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <SurfaceCard className="relative flex h-full flex-col overflow-hidden bg-dark p-8 text-white">
              <div aria-hidden className="pointer-events-none absolute inset-0 mesh-gradient opacity-30" />
              <div className="flex items-center gap-1.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
                </span>
                <span className="text-sm font-medium text-white/70">Live now</span>
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold">Market Open Live Session</h3>
              <p className="mt-2 text-white/70">Meera Iyer is walking through the pre-market watchlist.</p>

              <div className="mt-6 flex -space-x-3">
                {members.map((name) => (
                  <Avatar key={name} name={name} size={38} />
                ))}
              </div>

              <Button href="#community" variant="primary" size="lg" className="mt-8 w-full" icon={<ArrowRight size={18} />}>
                Join the community
              </Button>
            </SurfaceCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
