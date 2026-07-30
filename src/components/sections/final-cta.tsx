import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-primary via-primary to-accent px-6 py-20 text-center sm:px-16">
          <div aria-hidden className="pointer-events-none absolute inset-0 grid-pattern opacity-[0.08]" />
          <div aria-hidden className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-white/20 blur-3xl animate-blob" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -right-16 h-80 w-80 rounded-full bg-white/10 blur-3xl animate-blob-slow" />

          <Reveal className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold text-primary-foreground text-balance sm:text-5xl">
              Your first confident trade starts today
            </h2>
            <p className="mt-5 text-lg text-primary-foreground/80 text-balance">
              Join traders building real skill, one structured lesson at a time. No card required to start.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button href="#courses" variant="dark" size="lg" icon={<ArrowRight size={18} />}>
                Start learning free
              </Button>
              <Button href="#courses" variant="secondary" size="lg" className="border-transparent bg-white/90 text-dark hover:bg-white">
                Browse courses
              </Button>
            </div>

            <div className="mt-8 flex items-center justify-center gap-2 text-sm font-medium text-primary-foreground/80">
              <ShieldCheck size={16} />
              30-day money-back guarantee, no questions asked
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
