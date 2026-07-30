"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/utils";
import { InstagramIcon, LinkedinIcon, XIcon, YoutubeIcon } from "@/components/ui/social-icons";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Courses", href: "#courses" },
      { label: "Live sessions", href: "#community" },
      { label: "Mobile app", href: "#" },
      { label: "Analytics dashboard", href: "#features" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Press", href: "#" },
      { label: "Partners", href: "#" },
      { label: "Contact", href: "#" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "#" },
      { label: "Market glossary", href: "#" },
      { label: "Help center", href: "#" },
      { label: "Community guidelines", href: "#" },
      { label: "API docs", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of service", href: "/terms" },
      { label: "Privacy policy", href: "/privacy-policy" },
      { label: "Risk disclosure", href: "/terms#risk-disclosure" },
      { label: "Cookie policy", href: "/privacy-policy#cookies" },
    ],
  },
];

const socials = [
  { icon: XIcon, label: "X (Twitter)" },
  { icon: LinkedinIcon, label: "LinkedIn" },
  { icon: YoutubeIcon, label: "YouTube" },
  { icon: InstagramIcon, label: "Instagram" },
];

export function Footer() {
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <footer className="relative border-t border-border-soft bg-surface-muted/40">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">
              The premium platform for learning to trade and invest — courses, mentorship, and analytics in one place.
            </p>

            <form onSubmit={onSubmit} className="mt-6 max-w-sm">
              <label htmlFor="newsletter-email" className="text-sm font-semibold text-foreground">
                Get weekly market insights
              </label>
              <div className="mt-2 flex items-center gap-2">
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  placeholder="you@email.com"
                  className="w-full rounded-full border border-border-soft bg-surface px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus-ring"
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className={cn(
                    "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors focus-ring",
                    submitted ? "bg-primary text-primary-foreground" : "bg-dark text-white hover:bg-dark/90"
                  )}
                >
                  {submitted ? <Check size={16} /> : <ArrowRight size={16} />}
                </button>
              </div>
              {submitted && <p className="mt-2 text-xs font-medium text-primary">You&apos;re subscribed — welcome aboard.</p>}
            </form>

            <div className="mt-7 flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href="#"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-border-soft bg-surface text-muted transition-colors hover:border-primary/40 hover:text-primary focus-ring"
                >
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-semibold text-foreground">{col.title}</h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted transition-colors hover:text-foreground focus-ring rounded"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border-soft pt-8 sm:flex-row">
          <p className="text-xs text-muted">© {new Date().getFullYear()} Stoqtrade Technologies Pvt. Ltd. All rights reserved.</p>
          <p className="max-w-xl text-center text-xs text-muted sm:text-right">
            Stoqtrade provides educational content only and does not offer personalized investment, legal, or tax advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
