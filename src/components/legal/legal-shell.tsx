import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { Eyebrow } from "@/components/ui/section-heading";

export function LegalShell({
  eyebrow,
  title,
  lastUpdated,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  lastUpdated: string;
  intro: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex-1">
        <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48">
          <div aria-hidden className="absolute inset-0 mesh-gradient opacity-60" />
          <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-foreground text-balance sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 text-sm text-muted">Last updated: {lastUpdated}</p>
            <p className="mt-6 text-balance text-lg text-muted">{intro}</p>
          </div>
        </section>

        <section className="relative pb-24 sm:pb-32">
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <div className="flex flex-col gap-12 rounded-[24px] border border-border-soft bg-surface p-6 sm:p-10">
              {children}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div id={id} className="scroll-mt-28">
      <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">{title}</h2>
      <div className="mt-3 flex flex-col gap-3 text-sm leading-relaxed text-muted sm:text-base">{children}</div>
    </div>
  );
}
