"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDownRight, MoreHorizontal } from "lucide-react";
import { GlassCard } from "@/components/ui/glass-card";

const watchlist = [
  { ticker: "RELIANCE", name: "Reliance Industries", price: "₹2,842.15", change: "+1.24%", up: true },
  { ticker: "TCS", name: "Tata Consultancy Services", price: "₹3,912.60", change: "+0.68%", up: true },
  { ticker: "HDFCBANK", name: "HDFC Bank", price: "₹1,678.30", change: "-0.52%", up: false },
  { ticker: "INFY", name: "Infosys", price: "₹1,845.90", change: "+0.35%", up: true },
];

const linePath =
  "M0,120 C40,110 60,60 100,70 C140,80 160,40 200,45 C240,50 260,90 300,75 C340,60 360,20 400,30 C440,40 460,10 500,5";
const areaPath = `${linePath} L500,160 L0,160 Z`;

export function DashboardMockup() {
  return (
    <GlassCard className="relative overflow-hidden p-4 sm:p-6">
      <div aria-hidden className="pointer-events-none absolute inset-0 mesh-gradient opacity-60" />
      <div className="relative flex flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-muted">Total portfolio value</p>
            <div className="flex items-baseline gap-2">
              <p className="font-display text-3xl font-bold text-foreground sm:text-4xl">₹18,42,650</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {["1D", "1W", "1M", "1Y"].map((range, i) => (
              <span
                key={range}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  i === 2 ? "bg-primary text-primary-foreground" : "bg-surface-muted text-muted"
                }`}
              >
                {range}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
          <div className="rounded-[18px] bg-surface/60 p-3 sm:p-4">
            <svg viewBox="0 0 500 160" className="w-full" preserveAspectRatio="none" role="img" aria-label="Portfolio performance chart trending upward">
              <defs>
                <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00C896" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#00C896" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#00C896" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
              {[30, 65, 100, 135].map((y) => (
                <line key={y} x1="0" y1={y} x2="500" y2={y} stroke="currentColor" className="text-border-soft" strokeWidth="1" />
              ))}
              <motion.path
                d={areaPath}
                fill="url(#areaFill)"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
              />
              <motion.path
                d={linePath}
                fill="none"
                stroke="url(#lineStroke)"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.circle
                cx="500"
                cy="5"
                r="6"
                fill="#00C896"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.4, 1] }}
                transition={{ duration: 0.6, delay: 2.1 }}
              />
            </svg>
            <div className="mt-3 grid grid-cols-2 gap-3 text-center">
              {[
                { label: "Win rate", value: "78%" },
                { label: "Risk score", value: "Low" },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-surface-muted/70 px-2 py-3">
                  <p className="font-display text-lg font-bold text-foreground">{stat.value}</p>
                  <p className="text-[11px] text-muted">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[18px] bg-surface/60 p-3 sm:p-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-semibold text-foreground">Watchlist</p>
              <MoreHorizontal size={16} className="text-muted" />
            </div>
            <ul className="flex flex-col divide-y divide-border-soft">
              {watchlist.map((item, i) => (
                <motion.li
                  key={item.ticker}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.7 + i * 0.1 }}
                  className="flex items-center justify-between gap-2 py-2.5"
                >
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.ticker}</p>
                    <p className="text-[11px] text-muted">{item.name}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground">{item.price}</p>
                    <p
                      className={`flex items-center justify-end gap-0.5 text-[11px] font-semibold ${
                        item.up ? "text-primary" : "text-rose-500"
                      }`}
                    >
                      {item.up ? <ArrowUpRight size={11} /> : <ArrowDownRight size={11} />}
                      {item.change}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
