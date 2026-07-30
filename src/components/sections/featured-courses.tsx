"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { SurfaceCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/utils";

type Difficulty = "Beginner" | "Intermediate" | "Advanced";

const courses: {
  title: string;
  category: string;
  difficulty: Difficulty;
  hours: string;
  price: string;
  oldPrice?: string;
  gradient: string;
}[] = [
  {
    title: "Technical Analysis Foundations",
    category: "Charting",
    difficulty: "Beginner",
    hours: "6h",
    price: "₹1,999",
    oldPrice: "₹3,499",
    gradient: "from-[#00C896] to-[#38BDF8]",
  },
  {
    title: "Options Trading Mastery",
    category: "Derivatives",
    difficulty: "Advanced",
    hours: "11h",
    price: "₹4,999",
    gradient: "from-[#6366F1] to-[#38BDF8]",
  },
  {
    title: "Risk Management for Traders",
    category: "Portfolio",
    difficulty: "Intermediate",
    hours: "5h",
    price: "₹2,799",
    gradient: "from-[#FBBF24] to-[#FB7185]",
  },
  {
    title: "Swing Trading Playbook",
    category: "Strategy",
    difficulty: "Intermediate",
    hours: "8h",
    price: "₹3,499",
    gradient: "from-[#00C896] to-[#FBBF24]",
  },
  {
    title: "Reading Market Structure",
    category: "Charting",
    difficulty: "Beginner",
    hours: "4h",
    price: "₹1,599",
    oldPrice: "₹2,399",
    gradient: "from-[#38BDF8] to-[#A78BFA]",
  },
  {
    title: "Algorithmic Strategy Design",
    category: "Automation",
    difficulty: "Advanced",
    hours: "14h",
    price: "₹5,999",
    gradient: "from-[#FB7185] to-[#A78BFA]",
  },
];

const filters: ("All" | Difficulty)[] = ["All", "Beginner", "Intermediate", "Advanced"];

const difficultyStyles: Record<Difficulty, string> = {
  Beginner: "bg-primary/15 text-primary",
  Intermediate: "bg-accent/15 text-accent",
  Advanced: "bg-rose-500/15 text-rose-500",
};

export function FeaturedCourses() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visible = active === "All" ? courses : courses.filter((c) => c.difficulty === active);

  return (
    <section id="courses" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Course library"
          title="Learn from courses traders actually finish"
          description="Bite-sized lessons, real trade breakdowns, and practice drills — structured so you build a repeatable edge, not just theory."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter courses by difficulty">
          {filters.map((filter) => (
            <button
              key={filter}
              role="tab"
              aria-selected={active === filter}
              onClick={() => setActive(filter)}
              className={cn(
                "rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-ring",
                active === filter
                  ? "bg-dark text-white shadow-lg"
                  : "bg-surface-muted text-muted hover:text-foreground"
              )}
            >
              {filter}
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((course, i) => (
            <motion.div
              key={course.title}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <SurfaceCard className="group h-full overflow-hidden hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_30px_60px_-25px_rgba(15,23,42,0.3)]">
                <div className={cn("relative h-36 overflow-hidden bg-gradient-to-br", course.gradient)}>
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_60%)] transition-transform duration-700 group-hover:scale-125" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/25 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                    {course.category}
                  </span>
                  <span
                    className={cn(
                      "absolute right-4 top-4 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-sm",
                      "bg-white/25 text-white"
                    )}
                  >
                    {course.difficulty}
                  </span>
                  <ArrowUpRight className="absolute bottom-4 right-4 text-white/80 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" size={20} />
                </div>

                <div className="flex flex-col gap-4 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className={cn("rounded-full px-2.5 py-1 text-[11px] font-semibold", difficultyStyles[course.difficulty])}>
                      {course.difficulty}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-foreground transition-colors group-hover:text-primary">
                    {course.title}
                  </h3>

                  <div className="flex items-center gap-4 text-xs text-muted">
                    <span className="flex items-center gap-1"><Clock size={13} /> {course.hours}</span>
                  </div>

                  <div className="flex items-center justify-between border-t border-border-soft pt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-xl font-bold text-foreground">{course.price}</span>
                      {course.oldPrice && <span className="text-sm text-muted line-through">{course.oldPrice}</span>}
                    </div>
                    <button className="rounded-full bg-surface-muted px-4 py-2 text-sm font-semibold text-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground focus-ring">
                      Enroll
                    </button>
                  </div>
                </div>
              </SurfaceCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
