"use client";

import { motion } from "framer-motion";
import { Bell, Apple, Fingerprint, Radar, Wallet } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Avatar } from "@/components/ui/avatar";

const highlights = [
  { icon: Bell, title: "Real-time alerts", desc: "Price, news, and course reminders pushed straight to your lock screen." },
  { icon: Radar, title: "Market radar", desc: "Track your watchlist and portfolio performance from anywhere." },
  { icon: Fingerprint, title: "Biometric security", desc: "Face ID and fingerprint lock keep your account fully protected." },
];

function GooglePlayIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3.6 2.4a1 1 0 0 0-.6.9v17.4a1 1 0 0 0 .6.9l10.2-9.6L3.6 2.4Z" opacity=".9" />
      <path d="M14.9 12l2.9-2.7 3.7 2.1c.7.4.7 1.4 0 1.8l-3.7 2.1-2.9-3.3Z" opacity=".7" />
      <path d="M3.6 2.4 14 11l2.9-2.7-11.6-6.6c-.5-.3-1.1-.1-1.7.7Z" opacity=".6" />
      <path d="M3.6 21.6 14 13l2.9 2.7-11.6 6.6c-.5.3-1.1.1-1.7-.7Z" />
    </svg>
  );
}

export function MobileApp() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 mesh-gradient opacity-50" />
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-4 sm:px-6 lg:grid-cols-2">
        <div className="order-2 flex justify-center lg:order-1">
          <PhoneMockup />
        </div>

        <div className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Stoqtrade mobile"
            title="Your trading education, in your pocket"
            description="Keep learning, tracking, and staying connected to the market wherever you are — the full Stoqtrade experience, native on iOS and Android."
            align="left"
          />

          <div className="mt-10 flex flex-col gap-5">
            {highlights.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.08}>
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                    <item.icon size={20} />
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-dark px-5 py-3.5 text-white transition-transform hover:-translate-y-0.5 focus-ring"
            >
              <Apple size={22} />
              <span className="text-left leading-tight">
                <span className="block text-[10px] text-white/60">Download on the</span>
                <span className="block text-sm font-semibold">App Store</span>
              </span>
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-dark px-5 py-3.5 text-white transition-transform hover:-translate-y-0.5 focus-ring"
            >
              <GooglePlayIcon />
              <span className="text-left leading-tight">
                <span className="block text-[10px] text-white/60">Get it on</span>
                <span className="block text-sm font-semibold">Google Play</span>
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function PhoneMockup() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="animate-float relative"
    >
      <div className="relative h-[560px] w-[280px] rounded-[44px] border-[10px] border-dark bg-dark shadow-[0_40px_80px_-30px_rgba(15,23,42,0.5)]">
        <div className="absolute left-1/2 top-0 z-10 h-6 w-32 -translate-x-1/2 rounded-b-2xl bg-dark" />
        <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-surface">
          <div className="flex items-center justify-between px-5 pt-8 pb-3">
            <div>
              <p className="text-xs text-muted">Good morning</p>
              <p className="font-display font-bold text-foreground">Priya</p>
            </div>
            <Avatar name="Priya Sharma" size={34} />
          </div>

          <div className="mx-4 rounded-2xl bg-gradient-to-br from-primary to-accent p-4 text-white">
            <p className="text-xs text-white/80">Portfolio value</p>
            <p className="font-display text-2xl font-bold">₹48,204</p>
          </div>

          <div className="mx-4 mt-4 flex items-center justify-between rounded-2xl bg-surface-muted p-3">
            <div className="flex items-center gap-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <Wallet size={16} />
              </span>
              <div>
                <p className="text-xs font-semibold text-foreground">Next lesson</p>
                <p className="text-[11px] text-muted">Reading Order Flow</p>
              </div>
            </div>
            <span className="text-[11px] font-semibold text-primary">62%</span>
          </div>

          <div className="mx-4 mt-4 space-y-2.5">
            {[
              { label: "INFY", value: "+0.35%", up: true },
              { label: "HDFCBANK", value: "-0.52%", up: false },
              { label: "RELIANCE", value: "+1.24%", up: true },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between rounded-xl bg-surface-muted/60 px-3 py-2.5">
                <span className="text-xs font-semibold text-foreground">{row.label}</span>
                <span className={`text-xs font-semibold ${row.up ? "text-primary" : "text-rose-500"}`}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
