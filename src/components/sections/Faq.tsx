import SectionReveal from "@/components/ui/SectionReveal";
import FaqItem from "./FaqItem";

type QA = { q: string; a: string };

const FAQS: QA[] = [
  {
    q: "What is w3.hub?",
    a: "w3.hub is a coworking and event space for teams building in AI, robotics, quantum and blockchain. It is a Circuit Berlin house at Möckernstraße 120.",
  },
  {
    q: "Where is w3.hub located?",
    a: "w3.hub is at Möckernstraße 120, 10963 Berlin, in Kreuzberg, on the border to Mitte, next to Park am Gleisdreieck. U Gleisdreieck (U1, U2, U3) and U Möckernbrücke (U1, U3, U7) are each about 5 minutes on foot, and S Anhalter Bahnhof (S1, S2, S25, S26) is close by.",
  },
  {
    q: "Is w3.hub in Kreuzberg or in Mitte?",
    a: "The address is in Kreuzberg, right on the border to Mitte, next to Park am Gleisdreieck.",
  },
  {
    q: "Who uses w3.hub?",
    a: "Founders, developers and investors in frontier tech, plus the communities around them.",
  },
  {
    q: "What does a membership cost?",
    a: "Club starts at €180 per month and covers weekdays from 9:00 to 18:00. Pro starts at €275 per month with 24/7 access. A day pass is €30. Private offices are priced on request.",
  },
  {
    q: "Can I book w3.hub for an event?",
    a: "Yes. Up to 199 guests standing or 100 seated per floor, on several floors. Hackathons get 3 breakout rooms and 60 work spots and can run overnight. Send your date and guest count for a quote.",
  },
  {
    q: "Who runs w3.hub?",
    a: "w3.hub is a brand of Circuit Berlin.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function Faq() {
  return (
    <section className="w-full bg-paper py-16 md:py-20 lg:py-28">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <div className="mx-auto max-w-[1136px] px-5 md:px-8">
        <SectionReveal className="mb-8 md:mb-12 max-w-[820px]">
          <h2 className="font-display font-extrabold text-ink text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.1] lg:leading-[44px] tracking-tight">
            FAQ
          </h2>
          <p className="mt-4 font-body text-[16px] leading-6 font-medium text-muted">
            Got questions? We&apos;ve got the answers
          </p>
        </SectionReveal>

        <div className="flex flex-col gap-5">
          {FAQS.map((qa, i) => (
            <FaqItem key={qa.q} q={qa.q} a={qa.a} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
