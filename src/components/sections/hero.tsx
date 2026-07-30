"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, TrendingUp, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { DashboardMockup } from "@/components/sections/dashboard-mockup";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-40 pb-24 sm:pt-48 sm:pb-32">
      <div aria-hidden className="absolute inset-0 mesh-gradient" />
      <div aria-hidden className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-blob" />
      <div aria-hidden className="pointer-events-none absolute top-10 -right-32 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-3xl animate-blob-slow" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[640px] grid-pattern [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black,transparent)]" />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 text-center sm:px-6">
        <motion.div custom={0} initial="hidden" animate="visible" variants={fadeUp}>
          <Eyebrow>New · Live Market Labs every week</Eyebrow>
        </motion.div>

        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-7 font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-foreground text-balance sm:text-6xl md:text-7xl"
        >
          Learn to trade.
          <br />
          <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
            Invest with confidence.
          </span>
        </motion.h1>

        <motion.p
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-6 max-w-2xl text-balance text-lg text-muted sm:text-xl"
        >
          Stoqtrade pairs expert-led courses with a real-time market analytics dashboard,
          so you can practice, learn, and build wealth — one informed decision at a time.
        </motion.p>

        <motion.div
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button href="#courses" size="lg" icon={<ArrowRight size={18} />}>
            Start learning free
          </Button>
          <Button href="#courses" variant="secondary" size="lg" icon={<PlayCircle size={18} />}>
            Watch how it works
          </Button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto mt-20 max-w-5xl px-4 sm:px-6"
      >
        <DashboardMockup />

        <GlassCard
          className="hidden w-60 p-3 xl:absolute xl:-bottom-14 xl:-left-24 xl:block"
          style={{ animation: "float-y 5.6s ease-in-out infinite", animationDelay: "-1.2s" }}
        >
          <div className="flex items-center gap-3">
            <span className="h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br from-primary to-accent" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">Options Trading Mastery</p>
              <p className="mt-0.5 text-xs text-muted">12 modules · Derivatives</p>
            </div>
          </div>
        </GlassCard>

        <GlassCard
          className="animate-float absolute -right-2 -top-8 hidden w-56 p-4 sm:-right-6 md:block lg:-right-16"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-accent">
              <TrendingUp size={18} />
            </span>
            <div>
              <p className="text-xs text-muted">NIFTY 50</p>
              <p className="font-display text-lg font-bold text-foreground">24,198.85</p>
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <div className="relative mx-auto mt-28 flex max-w-3xl items-center justify-center gap-2 px-4 text-center sm:mt-16">
        <Sparkles size={14} className="text-primary" aria-hidden />
        <p className="text-sm text-muted">
          Scroll to explore courses, mentors, and the tools serious traders use daily
        </p>
      </div>
    </section>
  );
}
