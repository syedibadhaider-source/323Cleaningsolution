import { createFileRoute, Link } from "@tanstack/react-router";
import { MotionFadeIn } from "@/components/site/MotionFadeIn";
import { Clock, ArrowRight, Calendar, Bookmark } from "lucide-react";

import blog1 from "@/assets/323/gallery-4.jpg";
import blog2 from "@/assets/323/gallery-5.jpg";
import svcGutter from "@/assets/323/svc-gutter.jpg";
import svcPressure from "@/assets/323/svc-pressure.jpg";

export const Route = createFileRoute("/cleaning-tips")({
  head: () => ({
    meta: [
      { title: "Expert Exterior Care & Cleaning Tips — 323 Cleaning Solutions" },
      { name: "description", content: "Practical guides, seasonal checklists, and advice from our professional wash technicians in West Michigan to keep your property looking pristine." },
      { property: "og:title", content: "Expert Exterior Care & Cleaning Tips — 323 Cleaning Solutions" },
      { property: "og:description", content: "Practical guides and seasonal checklists to keep your siding, roof, and windows in pristine shape." },
      { property: "og:url", content: "/cleaning-tips" },
    ],
    links: [{ rel: "canonical", href: "/cleaning-tips" }],
  }),
  component: CleaningTipsPage,
});

const ARTICLES = [
  {
    tag: "Windows",
    readTime: "4 min read",
    date: "May 12, 2026",
    title: "How to Keep Your Windows Streak-Free Between Professional Cleans",
    desc: "Learn the secrets to maintaining flawless window glass, from dealing with heavy West Michigan spring pollen to the ideal DIY touch-up solutions that won't leave sticky film.",
    img: blog1,
  },
  {
    tag: "Soft Washing",
    readTime: "5 min read",
    date: "April 28, 2026",
    title: "Soft Washing vs. Pressure Washing: Which is Right for Siding?",
    desc: "Understand the differences between high-pressure blasting and gentle, chemical-based soft-washing. Learn why high pressure can ruin vinyl siding, shingle grit, and window seals.",
    img: blog2,
  },
  {
    tag: "Gutters",
    readTime: "3 min read",
    date: "March 15, 2026",
    title: "Why Regular Gutter Cleaning Prevents Costly Water Damage",
    desc: "Clogged gutters don't just overflow — they lead to wood rot in fascia boards, ruin landscaping, and pool water around foundations. We outline the ultimate semi-annual clearing checklist.",
    img: svcGutter,
  },
  {
    tag: "Concrete",
    readTime: "4 min read",
    date: "Feb 10, 2026",
    title: "Concrete Cleaning 101: Restoring Driveways & Sidewalks",
    desc: "Over time, driveways accumulate black algae, oil stains, and tire marks. Learn how high-performance surface cleaners create a uniform, streak-free shine that standard spray wands can't match.",
    img: svcPressure,
  },
];

const SEASONS = [
  {
    season: "Spring",
    tasks: ["Wash winter salt residue from foundations & walkways", "Clean screens and pollen coating from windows", "Inspect gutters for winter debris buildup"],
  },
  {
    season: "Summer",
    tasks: ["Soft-wash siding to eliminate early algae bloom", "Pressure wash concrete patios for outdoor grill season", "Check roof surfaces for black lichen patches"],
  },
  {
    season: "Fall",
    tasks: ["Clear leaves and pine needles from gutters and valleys", "Flush downspouts before the West Michigan freeze", "Final winter window detail for maximum natural light"],
  },
  {
    season: "Winter",
    tasks: ["Keep downspout outlets clear of heavy snow", "Monitor roof eaves for ice dam formations", "Plan spring cleaning schedule in advance"],
  },
];

function CleaningTipsPage() {
  return (
    <main className="bg-background min-h-screen">
      {/* 1. Header Hero */}
      <section className="bg-brand-mint/40 py-20 text-center">
        <div className="container-x mx-auto max-w-screen-xl px-4 sm:px-8">
          <MotionFadeIn>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-brand-green-deep">Learning Center</p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-navy leading-none">
              Exterior Care &amp; Tips
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-base sm:text-lg text-brand-navy/70 leading-relaxed">
              Helpful advice, visual guides, and seasonal checklists direct from our local cleaning specialists. Keep your home or business sparkling year-round.
            </p>
          </MotionFadeIn>
        </div>
      </section>

      {/* 2. Content Layout (Articles + Sidebar) */}
      <section className="container-x mx-auto max-w-screen-xl px-4 sm:px-8 py-16">
        <div className="grid lg:grid-cols-[2fr_1fr] gap-12 items-start">
          
          {/* Article List */}
          <div className="space-y-12">
            <MotionFadeIn>
              <h2 className="font-display text-3xl font-bold text-brand-navy mb-8 border-b border-brand-navy/10 pb-4">
                Latest Articles
              </h2>
            </MotionFadeIn>

            <div className="space-y-10">
              {ARTICLES.map((art, i) => (
                <MotionFadeIn key={art.title} delay={i * 0.08}>
                  <article className="group grid md:grid-cols-[0.85fr_1.45fr] gap-5 sm:gap-7 items-start bg-white rounded-2xl p-4 ring-1 ring-brand-navy/5 shadow-soft hover:shadow-card transition-shadow">
                    <div className="overflow-hidden rounded-xl aspect-[16/10] w-full shrink-0">
                      <img
                        src={art.img}
                        alt={art.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex flex-col justify-between h-full py-1">
                      <div>
                        <div className="flex items-center gap-4 text-xs font-bold text-brand-navy/50">
                          <span className="text-brand-green-deep font-black tracking-wide uppercase">{art.tag}</span>
                          <span className="flex items-center gap-1"><Clock className="size-3.5" /> {art.readTime}</span>
                        </div>
                        <h3 className="mt-3 font-display text-xl sm:text-2xl font-black text-brand-navy group-hover:text-brand-green-deep transition-colors leading-tight">
                          {art.title}
                        </h3>
                        <p className="mt-3 text-[15px] text-brand-navy/70 leading-relaxed">
                          {art.desc}
                        </p>
                      </div>
                      <div className="mt-5 pt-3 border-t border-brand-navy/5 flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs text-brand-navy/40 font-semibold">
                          <Calendar className="size-3.5" /> {art.date}
                        </span>
                        <Link
                          to="/contact"
                          className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-navy hover:text-brand-green-deep transition-colors"
                        >
                          Ask a Pro <ArrowRight className="size-4" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </MotionFadeIn>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-8 lg:sticky lg:top-28">
            <MotionFadeIn>
              <div className="rounded-2xl bg-brand-navy p-6 text-white shadow-soft">
                <Bookmark className="size-6 text-brand-blue mb-3" />
                <h3 className="font-display text-xl font-bold">Seasonal Wash Guide</h3>
                <p className="text-xs text-white/70 mt-1 leading-relaxed">
                  Keep track of standard maintenance milestones to maximize your home siding and roofing lifespan.
                </p>
                <div className="mt-6 space-y-5">
                  {SEASONS.map((se) => (
                    <div key={se.season} className="border-t border-white/10 pt-4 first:border-0 first:pt-0">
                      <h4 className="font-black text-sm text-white/90 tracking-wide uppercase">{se.season}</h4>
                      <ul className="mt-2 space-y-1.5 text-xs text-white/80">
                        {se.tasks.map((tk) => (
                          <li key={tk} className="flex items-start gap-2">
                            <span className="text-brand-mint font-bold mt-0.5">•</span>
                            <span>{tk}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </MotionFadeIn>

            <MotionFadeIn delay={0.1}>
              <div className="rounded-2xl bg-brand-mint/45 p-6 ring-1 ring-brand-navy/5 shadow-soft text-center">
                <h3 className="font-display text-xl font-black text-brand-navy">Need Help Outdoors?</h3>
                <p className="text-xs text-brand-navy/75 mt-2 leading-relaxed">
                  Don't risk ladders or high-reach cleaning yourself. Let West Michigan's safe soft-wash professionals handle the work.
                </p>
                <Link
                  to="/contact"
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-navy text-white px-5 py-3 text-xs font-black shadow-soft hover:bg-brand-green-deep transition-colors"
                >
                  Request A Free Quote <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </MotionFadeIn>
          </aside>

        </div>
      </section>
    </main>
  );
}
