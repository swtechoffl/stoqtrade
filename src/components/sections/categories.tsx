"use client";

import {
  CandlestickChart,
  LineChart,
  Repeat,
  ShieldHalf,
  Bot,
  Sparkles,
  Cpu,
  BrainCircuit,
} from "lucide-react";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const categories = [
  { icon: CandlestickChart, name: "Technical Analysis", courses: 42, color: "from-[#00C896] to-[#0EA5E9]" },
  { icon: Repeat, name: "Options & Derivatives", courses: 28, color: "from-[#6366F1] to-[#38BDF8]" },
  { icon: ShieldHalf, name: "Risk Management", courses: 19, color: "from-[#FBBF24] to-[#FB7185]" },
  { icon: Bot, name: "Algorithmic Trading", courses: 22, color: "from-[#A78BFA] to-[#6366F1]" },
  { icon: Sparkles, name: "AI Trading Tools", courses: 26, color: "from-[#FB923C] to-[#FBBF24]" },
  { icon: Cpu, name: "AI & Machine Learning", courses: 20, color: "from-[#38BDF8] to-[#00C896]" },
  { icon: LineChart, name: "Portfolio Strategy", courses: 24, color: "from-[#FB7185] to-[#A78BFA]" },
  { icon: BrainCircuit, name: "Trading Psychology", courses: 15, color: "from-[#00C896] to-[#FBBF24]" },
];

export function Categories() {
  return (
    <section className="relative py-24 sm:py-32 bg-surface-muted/40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Explore by category"
          title="Every market. Every strategy. One platform."
          description="Whether you trade equities, options, or build AI-powered strategies — build a structured curriculum around exactly what you need next."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((cat, i) => (
            <Reveal key={cat.name} delay={i * 0.05}>
              <motion.a
                href="#courses"
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-[24px] border border-border-soft bg-surface p-6 focus-ring"
              >
                <div
                  className={`absolute inset-0 -z-10 bg-gradient-to-br ${cat.color} opacity-0 transition-opacity duration-300 group-hover:opacity-[0.08]`}
                />
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${cat.color} text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
                >
                  <cat.icon size={22} />
                </span>
                <div>
                  <h3 className="font-display font-bold text-foreground">{cat.name}</h3>
                  <p className="mt-1 text-sm text-muted">{cat.courses} courses</p>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
