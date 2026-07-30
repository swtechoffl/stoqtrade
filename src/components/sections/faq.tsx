import { SectionHeading } from "@/components/ui/section-heading";
import { Accordion } from "@/components/ui/accordion";
import { Reveal } from "@/components/ui/reveal";

const faqs = [
  {
    question: "Do I need any trading experience to start?",
    answer:
      "No. Our Foundations track is built for complete beginners, and our adaptive path routes you to intermediate or advanced material once you've shown you're ready.",
  },
  {
    question: "Is this financial advice?",
    answer:
      "No. Stoqtrade is an education platform. Course content, simulations, and mentor commentary are for learning purposes only and are not personalized investment advice.",
  },
  {
    question: "Can I practice without risking real money?",
    answer:
      "Yes. Every plan includes access to our live-data paper trading simulator, so you can test strategies risk-free before committing real capital.",
  },
  {
    question: "What happens after my free trial?",
    answer:
      "You'll be prompted to choose a plan before you're ever charged — there's no surprise billing, and you can cancel anytime from your account settings.",
  },
  {
    question: "Do certificates carry any accreditation?",
    answer:
      "Certificates verify course completion and demonstrated proficiency within Stoqtrade's curriculum. They are recognized by our partner firms but are not a government-issued license.",
  },
  {
    question: "Can I access Stoqtrade on mobile?",
    answer:
      "Yes — our iOS and Android apps mirror the full web experience, including live sessions, your watchlist, and course progress sync.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading eyebrow="FAQ" title="Questions traders ask before they start" />
        <Reveal delay={0.15} className="mt-12">
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </section>
  );
}
