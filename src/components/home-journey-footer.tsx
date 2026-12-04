import type { ReactElement } from "react";
import { useState } from "react";

import travelPolicyAsset from "@/assets/travel_policy.png.asset.json";
import lostAndFoundAsset from "@/assets/lost_and_found.png.asset.json";
import officesAsset from "@/assets/air_thanlwin_offices.png.asset.json";
import workWithUsAsset from "@/assets/work_with_us.png.asset.json";
import mpuAsset from "@/assets/pay_mpu.png.asset.json";
import aPlusAsset from "@/assets/pay_a_plus.png.asset.json";
import ayaPayAsset from "@/assets/pay_aya_pay.png.asset.json";
import ctzPayAsset from "@/assets/pay_ctz_pay.png.asset.json";
import kbzPayAsset from "@/assets/pay_kbz_pay.png.asset.json";
import mmqrAsset from "@/assets/pay_mmqr.png.asset.json";
import uabPayAsset from "@/assets/pay_uab_pay.png.asset.json";
import waveMoneyAsset from "@/assets/pay_wave_money.png.asset.json";

type JourneyCard = {
  id: string;
  title: string;
  image: string;
  preview: string;
  full: string;
};

const JOURNEY_CARDS: Array<JourneyCard> = [
  {
    id: "travel-policy",
    title: "Travel Policy",
    image: travelPolicyAsset.url,
    preview: "Kindly check your email or contact Air Thanlwin's office one day before departure for your information, in case of ..",
    full: "Kindly check your email or contact Air Thanlwin's office one day before departure for your information, in case of any flight schedule changes, check-in requirements, or baggage updates.",
  },
  {
    id: "lost-and-found",
    title: "Lost and Found",
    image: lostAndFoundAsset.url,
    preview: "To report lost items, please inform a member of our staffs immediately. Air Thanlwin staff will guide you through the ...",
    full: "To report lost items, please inform a member of our staffs immediately. Air Thanlwin staff will guide you through the baggage tracing and recovery process at the airport counter.",
  },
  {
    id: "offices",
    title: "Air Thanlwin Offices",
    image: officesAsset.url,
    preview: "Commercial Office\nNo.150, Kabaraye Pagoda Road, Sayarsan Ward, Bahan Township, 11201, Yangon ...",
    full: "Commercial Office\nNo.150, Kabaraye Pagoda Road, Sayarsan Ward, Bahan Township, 11201, Yangon, Myanmar. Open Monday to Saturday for ticketing and passenger inquiries.",
  },
  {
    id: "work-with-us",
    title: "Work With Us",
    image: workWithUsAsset.url,
    preview: "We are always interested in enthusiastic and motivated people. If you would like to find out more about the career ...",
    full: "We are always interested in enthusiastic and motivated people. If you would like to find out more about the career opportunities at Air Thanlwin, please contact our HR team.",
  },
];

const FOOTER_GROUPS: Array<{ title: string; links: Array<string> }> = [
  { title: "About Us", links: ["Company Profile", "Our Vision", "The Fleet", "Gallery"] },
  { title: "Media Center", links: ["Inflight Magazine", "Announcement"] },
  { title: "Career", links: ["Work With Us"] },
  { title: "Support Us", links: ["Contact Us", "Feedback & Enquiry"] },
];

const PAYMENT_BADGES: Array<{ id: string; label: string; image: string }> = [
  { id: "mpu", label: "MPU", image: mpuAsset.url },
  { id: "a-plus", label: "A Plus", image: aPlusAsset.url },
  { id: "aya-pay", label: "AYA Pay", image: ayaPayAsset.url },
  { id: "ctz-pay", label: "CTZPay", image: ctzPayAsset.url },
  { id: "kbz-pay", label: "KBZ Pay", image: kbzPayAsset.url },
  { id: "mmqr", label: "MMQR", image: mmqrAsset.url },
  { id: "uab-pay", label: "uab pay", image: uabPayAsset.url },
  { id: "wave-money", label: "Wave Money", image: waveMoneyAsset.url },
];

export function HomeJourneyFooter(): ReactElement {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <>
      <section className="bg-[#f4f4f4] px-8 py-16">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-center text-2xl font-medium tracking-wide text-foreground/85">
            ENJOY YOUR JOURNEY
          </h2>
          <div className="mt-8 space-y-7">
            {JOURNEY_CARDS.map((card) => {
              const isOpen = expanded === card.id;
              return (
                <article key={card.id} className="overflow-hidden bg-background shadow-xs">
                  <h3 className="py-4 text-center text-xl font-semibold text-muted-foreground">
                    {card.title}
                  </h3>
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="w-full object-cover"
                  />
                  <div className="px-7 py-7">
                    <p className="whitespace-pre-line text-base leading-relaxed text-muted-foreground">
                      {isOpen ? card.full : card.preview}
                    </p>
                    <button
                      type="button"
                      onClick={() => { setExpanded(isOpen ? null : card.id); }}
                      className="mt-5 text-sm font-medium tracking-wide text-muted-foreground hover:text-foreground"
                    >
                      {isOpen ? "READ LESS «" : "READ MORE  »"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-background px-8 py-14">
        <div className="mx-auto max-w-2xl">
          <div className="space-y-8">
            {FOOTER_GROUPS.map((group) => (
              <div key={group.title}>
                <h3 className="text-2xl font-normal text-foreground/85">{group.title}</h3>
                <ul className="mt-3 space-y-2.5">
                  {group.links.map((label) => (
                    <li key={label} className="text-base text-foreground/80">
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="my-8 border-t border-border" />

          <div>
            <h3 className="text-xl font-normal text-foreground/85">Follow us on</h3>
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Air Thanlwin on Facebook"
              className="mt-4 inline-flex size-10 items-center justify-center rounded-xs bg-[#3b5998] text-xl font-bold text-white"
            >
              f
            </a>
          </div>

          <div className="mt-9">
            <h3 className="text-xl font-normal text-foreground/85">We Accept</h3>
            <div className="mt-4 grid grid-cols-4 gap-2.5">
              {PAYMENT_BADGES.map((badge) => (
                <div
                  key={badge.id}
                  className="flex aspect-[7/4] items-center justify-center overflow-hidden border border-foreground/40 bg-white"
                >
                  <img
                    src={badge.image}
                    alt={badge.label}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 border-t border-border pt-4 text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} Air Thanlwin. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}