import SectionReveal from "@/components/ui/SectionReveal";

// Fact block for GEO / AI answer engines. Rendered as a real <dl> in the
// source (no images, no JS gate) so crawlers can read every value.
type Fact = { term: string; detail: string };

const FACTS: Fact[] = [
  {
    term: "Address",
    detail:
      "Möckernstraße 120, 10963 Berlin. Kreuzberg, on the border to Mitte, next to Park am Gleisdreieck.",
  },
  { term: "Building", detail: "2,500 sqm on 5 floors" },
  {
    term: "Coworking",
    detail:
      "Club from €180 per month (Mon to Fri, 9:00 to 18:00), Pro from €275 per month (24/7 access), day pass €30",
  },
  {
    term: "Private offices",
    detail: "8 new offices on the 4th floor, move-in from April 1, 2027",
  },
  {
    term: "Meeting rooms",
    detail: "4 rooms for up to 6 people, 2 rooms for up to 10, bookable by the hour",
  },
  {
    term: "Events",
    detail: "Up to 199 guests standing or 100 seated per floor, quote on request",
  },
  {
    term: "Hackathons",
    detail: "3 breakout rooms, 60 work spots, overnight possible",
  },
  { term: "Access", detail: "Lift, step-free entrance, accessible restroom" },
];

export default function KeyFacts() {
  return (
    <section className="w-full bg-paper py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[1136px] px-5 md:px-8">
        <SectionReveal className="mb-8 md:mb-12 max-w-[820px]">
          <h2 className="font-display font-extrabold text-ink text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.1] lg:leading-[44px] tracking-tight">
            Key Facts
          </h2>
          <p className="mt-4 font-body text-[16px] leading-6 font-medium text-muted">
            Everything about w3.hub in Berlin Kreuzberg, at a glance
          </p>
        </SectionReveal>

        <SectionReveal>
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-3xl bg-warm-grey ring-1 ring-warm-grey sm:grid-cols-2">
            {FACTS.map((f) => (
              <div key={f.term} className="flex flex-col gap-1 bg-white p-5 md:p-6">
                <dt className="font-display text-[14px] font-extrabold uppercase tracking-[0.06em] text-muted">
                  {f.term}
                </dt>
                <dd className="font-body text-[16px] leading-6 text-ink">
                  {f.detail}
                </dd>
              </div>
            ))}
          </dl>
        </SectionReveal>
      </div>
    </section>
  );
}
