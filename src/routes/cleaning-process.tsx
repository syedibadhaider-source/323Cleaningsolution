import { createFileRoute, Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MotionFadeIn } from "@/components/site/MotionFadeIn";

import svcWindow from "@/assets/323/svc-window.jpg";
import svcHouseWash from "@/assets/323/svc-house.jpg";
import svcPressure from "@/assets/323/svc-pressure.jpg";
import svcGutter from "@/assets/323/svc-gutter.jpg";
import teamImg from "@/assets/clany-team-323.jpg";

export const Route = createFileRoute("/cleaning-process")({
  head: () => ({
    meta: [
      { title: "Our Cleaning Process — 323 Cleaning Solutions" },
      {
        name: "description",
        content:
          "Step-by-step professional exterior cleaning processes from 323 Cleaning Solutions. See how we wash windows, soft-wash siding, and clear gutters in West Michigan.",
      },
      { property: "og:title", content: "Our Cleaning Process — 323 Cleaning Solutions" },
      {
        property: "og:description",
        content: "How we clean — step by step, service by service.",
      },
      { property: "og:url", content: "/cleaning-process" },
    ],
    links: [{ rel: "canonical", href: "/cleaning-process" }],
  }),
  component: CleaningProcessPage,
});

const SERVICES_PROCESS = [
  {
    id: "window",
    label: "Window Cleaning",
    title: "Our Window Cleaning Process",
    image: svcWindow,
    intro:
      "Crystal-clear, streak-free windows inside and out. We wash screens, brush down tracks, and polish glass to perfection.",
    bullets: [
      "Pure-water fed pole system for high-reach exterior glass",
      "Manual squeegee clean for interior windows and close-ups",
      "Thorough scrubbing and washing of all window screens",
      "Wipe-down and brushing of sills, tracks, and frames",
      "Post-cleaning inspection for streaks, drips, or spots",
    ],
  },
  {
    id: "house-wash",
    label: "House Washing",
    title: "Our House Soft-Wash Process",
    image: svcHouseWash,
    intro:
      "We use soft-wash technology to safely lift mold, algae, and grime from vinyl, wood, stucco, and aluminum siding without the risk of high-pressure damage.",
    bullets: [
      "Application of biodegradable, eco-safe cleaning detergent",
      "Gentle low-pressure rinse to prevent water intrusion",
      "Special attention to corners, soffits, and gutters",
      "Pre-wetting and final rinse of surrounding landscaping",
      "Removal of spiderwebs, bird nests, and stubborn grime",
    ],
  },
  {
    id: "pressure-wash",
    label: "Pressure Washing",
    title: "Flat Surface Pressure Washing",
    image: svcPressure,
    intro:
      "Restore the bright, clean look of concrete driveways, sidewalks, brick patios, and wood/composite decks.",
    bullets: [
      "High-power commercial surface cleaners for even, streak-free concrete cleaning",
      "Pre-treatment to kill weed spores and break down deep-set oil/rust stains",
      "Low-pressure washing for delicate wood deck and fence boards",
      "Complete post-rinse of all surrounding surfaces and landscaping",
      "Optional application of post-treatment to inhibit mold and weed regrowth",
    ],
  },
  {
    id: "gutter",
    label: "Gutter Cleaning",
    title: "Gutter Clear-Out & Brightening",
    image: svcGutter,
    intro:
      "Prevent water damage and protect your foundation with fully cleared gutters and downspouts.",
    bullets: [
      "Hand-removal of all leaves, twigs, debris, and muck from gutter troughs",
      "High-volume flushing of downspouts to verify free-flowing drainage",
      "Bagging and disposal of all gutter debris (we leave no mess behind)",
      "Optional exterior hand-scrubbing of gutter faces to remove ugly black streaks",
      "Gutter guard inspection and advice on future maintenance",
    ],
  },
] as const;

const TIPS = [
  "Clean your gutters twice a year — once in spring and once in late fall — to prevent blockages.",
  "Wash your windows at least twice a year to prevent hard water deposits from permanently etching the glass.",
  "Soft-wash siding annually to stop green algae from eating into vinyl seams or staining stucco.",
  "Check downspouts during heavy rain to ensure water is draining away from your foundation.",
  "Avoid using high-pressure wands on roof shingles; always use gentle soft-wash treatments for moss removal.",
  "Keep trees and large bushes trimmed back at least 3 feet from siding to reduce shade and moisture buildup.",
];

function CleaningProcessPage() {
  return (
    <main className="bg-background">
      {/* 1. Intro band */}
      <section className="bg-brand-mint/40">
        <div className="container-x mx-auto max-w-screen-xl px-4 sm:px-8 lg:px-12 py-24 text-center">
          <MotionFadeIn>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-brand-green-deep">
              Cleaning Process
            </p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-navy">
              Our Cleaning Process
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-base sm:text-lg text-brand-navy/70 leading-relaxed">
              When balancing a busy family schedule or running a business, keeping up with exterior property maintenance can be a challenge. At 323 Cleaning Solutions, we handle the hard, outdoor work so you can enjoy your clean property with complete peace of mind.
            </p>
          </MotionFadeIn>
        </div>
      </section>

      {/* 2. Full Service Cleaning — tabs */}
      <section className="container-x mx-auto max-w-screen-xl px-4 sm:px-8 lg:px-12 pb-20">
        <div className="rounded-2xl bg-brand-mint/40 ring-1 ring-brand-navy/5 p-6 sm:p-12">
          <div className="text-center">
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-brand-green-deep">
              Professional Service Process
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy">
              How We Deliver Shine
            </h2>
          </div>

          <Tabs defaultValue="window" className="mt-10">
            <TabsList className="mx-auto flex flex-wrap justify-center gap-2 bg-transparent h-auto p-0">
              {SERVICES_PROCESS.map((r) => (
                <TabsTrigger
                  key={r.id}
                  value={r.id}
                  className="rounded-lg bg-white text-brand-navy/85 px-5 py-2.5 text-sm font-semibold ring-1 ring-brand-navy/10 data-[state=active]:bg-brand-blue data-[state=active]:text-white data-[state=active]:ring-0 transition cursor-pointer"
                >
                  {r.label}
                </TabsTrigger>
              ))}
            </TabsList>

            {SERVICES_PROCESS.map((r) => (
              <TabsContent key={r.id} value={r.id} className="mt-10">
                <div className="grid lg:grid-cols-2 gap-10 items-center">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-brand-navy">
                      {r.title}
                    </h3>
                    <p className="mt-4 text-brand-navy/70 leading-relaxed">{r.intro}</p>
                    <ul className="mt-6 space-y-3">
                      {r.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                            <Check className="size-3.5" strokeWidth={3} />
                          </span>
                          <span className="text-[15px] text-brand-navy/85">{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl overflow-hidden ring-1 ring-brand-navy/10 shadow-soft">
                    <img
                      src={r.image}
                      alt={`${r.title} — 323 Cleaning Solutions`}
                      className="w-full h-[360px] sm:h-[420px] object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>

          <div className="mt-12 text-center">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-brand-blue text-white px-8 py-3.5 text-sm font-bold shadow-soft hover:opacity-90 transition"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </section>

      {/* 3. How Curb Appeal Impacts Your Property Value */}
      <section className="container-x mx-auto max-w-screen-xl px-4 sm:px-8 lg:px-12 pb-20">
        <MotionFadeIn>
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-brand-green-deep">
                Why It Matters
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy leading-tight">
                How Curb Appeal Impacts Your Property
              </h2>
            </div>
            <p className="text-brand-navy/70 leading-relaxed pt-2">
              Hiring a professional exterior wash team is a smart way to invest in your property. Regular window cleaning, soft-washing, and gutter clearing prevent costly damages (like wood rot, shingle damage, and basement flooding) while ensuring your property looks beautiful and welcoming year-round.
            </p>
          </div>
        </MotionFadeIn>

        <div className="relative mt-10 rounded-2xl overflow-hidden">
          <img
            src={teamImg}
            alt="323 Cleaning Solutions team at work"
            className="w-full h-[420px] sm:h-[520px] object-cover"
            loading="lazy"
          />
          <Link
            to="/contact"
            className="absolute top-6 left-1/2 -translate-x-1/2 inline-flex items-center justify-center rounded-full bg-white text-brand-navy px-7 py-3 text-sm font-bold shadow-elevated hover:bg-brand-mint transition"
          >
            Contact us
          </Link>
        </div>
      </section>

      {/* 4. Tips */}
      <section className="bg-brand-mint/40">
        <div className="container-x mx-auto max-w-screen-xl px-4 sm:px-8 lg:px-12 py-20">
          <MotionFadeIn>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-brand-green-deep">
              Tips
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy">
              Tips to Keep Your Property <br className="hidden sm:block" /> in Top Shape
            </h2>
          </MotionFadeIn>

          <div className="mt-10 grid sm:grid-cols-2 gap-4">
            {TIPS.map((tip, i) => (
              <MotionFadeIn key={tip} delay={i * 0.04}>
                <div className="rounded-2xl bg-white p-5 ring-1 ring-brand-navy/5 shadow-soft flex items-start gap-3">
                  <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                    <Check className="size-4" strokeWidth={3} />
                  </span>
                  <p className="text-[15px] text-brand-navy/85 leading-relaxed">{tip}</p>
                </div>
              </MotionFadeIn>
            ))}
          </div>

          <div className="mt-10 grid sm:grid-cols-[auto,1fr] gap-4 items-stretch">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-2xl bg-white text-brand-navy px-8 py-6 text-sm font-bold shadow-soft hover:bg-brand-mint transition ring-1 ring-brand-navy/5"
            >
              Get a Free Quote
            </Link>
            <div className="rounded-2xl bg-white p-5 ring-1 ring-brand-navy/5 shadow-soft flex items-start gap-3">
              <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue">
                <Check className="size-4" strokeWidth={3} />
              </span>
              <p className="text-[15px] text-brand-navy/85 leading-relaxed">
                Aim to soft-wash your house siding at least once a year. This keeps algae and mildew spores from embedding into the vinyl seams, saving money on painting or repairs down the road.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}