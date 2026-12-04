import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Menu } from "lucide-react";
import { FlightForm } from "@/components/flight-form";
import { BookingSearch } from "@/components/booking-search";
import logo from "@/assets/logo.png";
import { BannerSlider } from "@/components/banner-slider";
import { HomeHighlights } from "@/components/home-highlights";
import { HomeJourneyFooter } from "@/components/home-journey-footer";
import i1 from "@/assets/info_3146.jpg";
import i2 from "@/assets/info_3147.jpg";
import i3 from "@/assets/info_3148.jpg";
import i4 from "@/assets/info_3149.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Air Thanlwin — Safe Wings to Fly" },
      { name: "description", content: "Book Air Thanlwin domestic flights in Myanmar." },
      { property: "og:title", content: "Air Thanlwin — Safe Wings to Fly" },
      { property: "og:description", content: "Book Air Thanlwin domestic flights in Myanmar." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [tab, setTab] = useState<"flights" | "booking">("flights");
  return (
    <div className="min-h-screen bg-background">
      <div className="border-b px-4 py-3 md:px-10">
        <button className="rounded-full bg-brand-lime px-6 py-1.5 text-sm font-medium tracking-widest text-foreground">
          AGENT LOGIN
        </button>
      </div>

      <header className="px-4 pt-4 md:px-10">
        <div className="flex items-center justify-between gap-3">
          <img src={logo} alt="Air Thanlwin — Safe Wings to Fly" className="h-14 w-auto min-w-0 md:h-20" />
          <button aria-label="Menu" className="shrink-0 p-1">
            <Menu className="h-7 w-7" />
          </button>
        </div>
        <div className="mt-3 flex justify-end gap-4 pb-4 pr-6">
          <svg viewBox="0 0 19 10" className="h-7 w-11" aria-label="English">
            {Array.from({ length: 13 }).map((_, i) => (
              <rect key={i} y={(i * 10) / 13} width="19" height={10 / 13} fill={i % 2 ? "#fff" : "#b22234"} />
            ))}
            <rect width="7.6" height={70 / 13} fill="#3c3b6e" />
          </svg>
          <svg viewBox="0 0 18 12" className="h-7 w-11" aria-label="မြန်မာ">
            <rect width="18" height="4" fill="#fecb00" />
            <rect y="4" width="18" height="4" fill="#34b233" />
            <rect y="8" width="18" height="4" fill="#ea2839" />
            <polygon fill="#fff" points="9,1.6 10.3,5.4 14.3,5.4 11.1,7.8 12.3,11.6 9,9.3 5.7,11.6 6.9,7.8 3.7,5.4 7.7,5.4" />
          </svg>
        </div>
      </header>

      <BannerSlider />

      <section className="mx-auto max-w-md px-10 py-16">
        <div className="flex">
          <button
            onClick={() => { setTab("flights"); }}
            className={`flex w-1/2 flex-col items-center gap-1 rounded-t-md py-4 text-sm font-bold ${tab === "flights" ? "bg-brand-lime" : ""}`}
          >
            <svg viewBox="0 0 64 64" aria-hidden="true" className="size-6 shrink-0 fill-current text-flight-ink">
              <path d="M32 2c-3 0-5 3-5 7v15L2 40v7l25-7v14l-7 6v4l12-3 12 3v-4l-7-6V40l25 7v-7L37 24V9c0-4-2-7-5-7Z" />
            </svg>
            FLIGHTS
          </button>
          <button
            onClick={() => { setTab("booking"); }}
            className={`flex w-1/2 flex-col items-center gap-1 rounded-t-md py-4 text-sm font-bold ${tab === "booking" ? "bg-muted" : ""}`}
          >
            <svg viewBox="0 0 64 64" aria-hidden="true" className="size-6 shrink-0 fill-current text-flight-label">
              <path fillRule="evenodd" d="m19 14 10 1 1 7 6 3 6-3 6 9-5 5v7l5 4-6 10-7-3-6 3-1 7H18l-2-7-6-3-6 3-6-10 5-5v-7l-5-4 6-10 7 3 6-3 2-8Zm4 17a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z" transform="translate(4 -2) scale(.9)" />
              <path d="m51 2 3 8 8 3-8 3-3 8-3-8-8-3 8-3 3-8Zm5 28 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5Z" />
            </svg>
            YOUR BOOKING
          </button>
        </div>
        {tab === "booking" ? <BookingSearch /> : <FlightForm />}
      </section>

      <section className="mt-40 bg-linear-to-r from-[#c8d82a] via-[#a3a61c] to-[#e46a3e] px-10 py-16 text-white">
        <div className="mx-auto max-w-2xl">
          <h2 className="text-3xl font-bold leading-tight md:text-4xl">Welcome to Air Thanlwin</h2>
          <p className="mt-4 text-justify text-lg leading-relaxed">
            Air Thanlwin Holding Ltd. was founded in February 2014, and boasts a remarkable safety record of many years without a single accident or incident. In a journey spanning nearly four years, Air Thanlwin made a strategic decision in 2019 to redefine its brand identity.{" "}
            <span className="text-foreground">read more</span>
          </p>
        </div>
      </section>

      <div className="bg-[#f4ecec] px-10 pb-20 pt-24">
        <div className="mx-auto max-w-2xl space-y-14">
          {[{ img: i1, alt: "Passenger notice" }, { img: i2, alt: "Online booking" }, { img: i3, alt: "Checked baggage for Myitkyina" }].map(({ img, alt }) => (
            <img key={alt} src={img} alt={alt} loading="lazy" className="w-full shadow-[10px_10px_0_rgba(0,0,0,0.12)]" />
          ))}
          <h2 className="pt-16 text-center text-4xl font-bold text-foreground/80">ATL Information</h2>
          <img src={i4} alt="ATL Information" loading="lazy" className="mx-auto w-[88%] shadow-[10px_10px_0_rgba(0,0,0,0.12)]" />
          <h2 className="text-center text-4xl font-bold text-foreground/80">Website Booking Procedure</h2>
          <iframe src="https://www.youtube.com/embed/U7JmtO61jNE" title="Website Booking Procedure" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen className="aspect-video w-full" />
        </div>
      </div>

      <HomeHighlights />
      <HomeJourneyFooter />
    </div>
  );
}
