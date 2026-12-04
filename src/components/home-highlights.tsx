import type { ReactElement } from "react";
import { useState } from "react";
import { Check, Luggage, Signpost } from "lucide-react";

import highlightDestinationsAsset from "@/assets/highlight_destinations.png.asset.json";
import flightScheduleAsset from "@/assets/flight_schedule.png.asset.json";
import comingSoonAsset from "@/assets/coming_soon.png.asset.json";

type InfoCard = {
  id: string;
  title: string;
  preview: string;
  full: string;
  icon: "vision" | "mission" | "baggage";
};

const INFO_CARDS: Array<InfoCard> = [
  {
    id: "vision",
    title: "Our Vision",
    preview: "AIR THANLWIN believes that efficient communication",
    full: "AIR THANLWIN believes that efficient communication and safe, reliable domestic air travel connect communities and support Myanmar's growth.",
    icon: "vision",
  },
  {
    id: "mission",
    title: "Our Mission",
    preview: "Our mission is to continuously strive to",
    full: "Our mission is to continuously strive to deliver safe, punctual, and hospitable flights across Myanmar with high operational standards.",
    icon: "mission",
  },
  {
    id: "baggage",
    title: "Extra baggage information",
    preview: "Excess baggage will be charged accordingly",
    full: "Excess baggage will be charged accordingly based on the route and total weight exceeding the standard free baggage allowance at check-in.",
    icon: "baggage",
  },
];

function CardIcon({ kind }: { kind: InfoCard["icon"] }): ReactElement {
  if (kind === "vision") {
    return <Signpost className="size-9 shrink-0 text-[#d85a1a]" strokeWidth={2.2} />;
  }
  if (kind === "mission") {
    return (
      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#d85a1a] text-white">
        <Check className="size-5" strokeWidth={3} />
      </span>
    );
  }
  return <Luggage className="size-9 shrink-0 text-[#d85a1a]" strokeWidth={2.2} />;
}

function SectionRibbon({ title }: { title: string }): ReactElement {
  return (
    <div className="relative overflow-hidden border-t-2 border-[#e46a3e] border-b-2 border-b-brand-lime bg-background py-3 text-center">
      <span
        aria-hidden="true"
        className="absolute left-0 top-0 size-0 border-t-[26px] border-r-[26px] border-t-[#e46a3e] border-r-transparent"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 right-0 size-0 border-b-[26px] border-l-[26px] border-b-brand-lime border-l-transparent"
      />
      <h3 className="text-xl font-bold text-foreground/85">{title}</h3>
    </div>
  );
}

export function HomeHighlights(): ReactElement {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section className="bg-background px-8 py-14">
      <div className="mx-auto max-w-2xl space-y-6">
        {INFO_CARDS.map((card) => {
          const isOpen = expanded === card.id;
          return (
            <article
              key={card.id}
              className="flex items-start gap-5 rounded-md border border-[#d85a1a] bg-background p-6"
            >
              <div className="pt-1">
                <CardIcon kind={card.icon} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-xl font-medium text-foreground/85">{card.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {isOpen ? card.full : `${card.preview} ...`}{" "}
                  <button
                    type="button"
                    onClick={() => { setExpanded(isOpen ? null : card.id); }}
                    className="font-medium text-foreground hover:underline"
                  >
                    {isOpen ? "read less" : "read more"}
                  </button>
                </p>
              </div>
            </article>
          );
        })}

        <div className="space-y-8 pt-6">
          <div className="space-y-4">
            <img
              src={highlightDestinationsAsset.url}
              alt="Highlight Destinations"
              loading="lazy"
              className="w-full rounded-md object-cover shadow-md"
            />
            <SectionRibbon title="Highlight Destinations" />
          </div>

          <div className="space-y-4">
            <img
              src={flightScheduleAsset.url}
              alt="Flight Schedule"
              loading="lazy"
              className="w-full rounded-md object-cover shadow-md"
            />
            <SectionRibbon title="Flight Schedule" />
          </div>

          <div className="space-y-4">
            <img
              src={comingSoonAsset.url}
              alt="Coming Soon"
              loading="lazy"
              className="w-full rounded-md object-cover shadow-md"
            />
            <SectionRibbon title="Frequent Flyer" />
          </div>
        </div>
      </div>
    </section>
  );
}