"use client";

import { motion } from "framer-motion";
import { BarChart3, Radio, Shield, Sparkles, Award, Compass } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/glass-card";
import { Reveal } from "@/components/ui/reveal";

const timeline = [
  { title: "Learn", desc: "Structured video lessons taught by working traders." },
  { title: "Practice", desc: "Paper-trade strategies inside a live market simulator." },
  { title: "Analyze", desc: "Review your decisions with built-in performance analytics." },
  { title: "Trade", desc: "Go live with confidence, backed by your own track record." },
];

const smallFeatures = [
  { icon: Radio, title: "Live Market Labs", desc: "Weekly live sessions breaking down real trades in real time." },
  { icon: Shield, title: "Risk Guardrails", desc: "Built-in position sizing tools that flag oversized risk before you click." },
  { icon: Award, title: "Verified Certificates", desc: "Share your progress with a certificate employers actually recognize." },
];

export function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Platform"
          title="One platform, from first lesson to first live trade"
          description="Stoqtrade unifies education and execution analytics so what you learn maps directly onto how you trade."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2">
            <SurfaceCard className="relative h-full overflow-hidden p-8 sm:p-10">
              <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                <BarChart3 size={22} />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-foreground sm:text-3xl">
                Real-time analytics dashboard
              </h3>
              <p className="mt-3 max-w-lg text-muted">
                Track win rate, drawdown, and risk exposure automatically —
                every simulated and live trade feeds your personal scorecard.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: "Win rate", value: "78%" },
                  { label: "Sharpe ratio", value: "1.92" },
                  { label: "Max drawdown", value: "-6.4%" },
                  { label: "Trades logged", value: "1,204" },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    className="rounded-2xl bg-surface-muted p-4"
                  >
                    <p className="font-display text-xl font-bold text-foreground">{stat.value}</p>
                    <p className="mt-1 text-xs text-muted">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </SurfaceCard>
          </Reveal>

          <Reveal delay={0.1}>
            <SurfaceCard className="relative h-full overflow-hidden bg-dark p-8 text-white">
              <div aria-hidden className="pointer-events-none absolute inset-0 mesh-gradient opacity-40" />
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-primary">
                <Compass size={22} />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold">Personalized learning path</h3>
              <p className="mt-3 text-white/70">
                Adaptive curriculum recommends your next lesson based on your trading style and gaps.
              </p>
              <div className="mt-8 flex items-center gap-2">
                <Sparkles size={16} className="text-primary" />
                <span className="text-sm font-medium text-white/80">Powered by your practice data</span>
              </div>
            </SurfaceCard>
          </Reveal>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {smallFeatures.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.08}>
              <SurfaceCard className="h-full p-6 hover:-translate-y-1 hover:border-primary/30">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                  <f.icon size={20} />
                </span>
                <h3 className="mt-4 font-display font-bold text-foreground">{f.title}</h3>
                <p className="mt-2 text-sm text-muted">{f.desc}</p>
              </SurfaceCard>
            </Reveal>
          ))}
        </div>

        <div className="relative mt-24">
          <Reveal className="mb-12 text-center">
            <h3 className="font-display text-2xl font-bold text-foreground sm:text-3xl">Your path to your first live trade</h3>
          </Reveal>

          <div className="relative grid grid-cols-1 gap-10 sm:grid-cols-4 sm:gap-6">
            <div className="absolute left-0 right-0 top-6 hidden h-px bg-border-soft sm:block" aria-hidden />
            <motion.div
              className="absolute left-0 top-6 hidden h-px bg-gradient-to-r from-primary to-accent sm:block"
              initial={{ width: "0%" }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden
            />
            {timeline.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.12} className="relative flex flex-col items-center text-center sm:items-start sm:text-left">
                <span className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-dark font-display text-lg font-bold text-white ring-8 ring-background">
                  {i + 1}
                </span>
                <h4 className="mt-4 font-display font-bold text-foreground">{step.title}</h4>
                <p className="mt-1 text-sm text-muted">{step.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
