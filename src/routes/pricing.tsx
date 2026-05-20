import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, ArrowRight, Home, Droplets, Shovel, Waves, Sparkles } from "lucide-react";
import { MotionFadeIn } from "@/components/site/MotionFadeIn";

export const Route = createFileRoute("/pricing")({
  head: () => ({
    meta: [
      { title: "Transparent Pricing — 323 Cleaning Solutions" },
      { name: "description", content: "Clear starting rates and premium bundled packages for window cleaning, soft-washing, pressure washing, and gutter clearing in West Michigan." },
      { property: "og:title", content: "Transparent Pricing — 323 Cleaning Solutions" },
      { property: "og:description", content: "Honest, clear pricing with bundle discounts. Get your free estimate today." },
      { property: "og:url", content: "/pricing" },
    ],
    links: [{ rel: "canonical", href: "/pricing" }],
  }),
  component: PricingPage,
});

const PACKAGES = [
  {
    name: "Essential Brightness",
    price: "149",
    desc: "Perfect for a quick property refresh. Choose either exterior window detailing or gutter clean-out.",
    features: [
      "Exterior Window Wash (Up to 15 Windows)",
      "OR Full Gutter & Downspout Clear-out",
      "Sill & screen wipe-down",
      "Fully licensed & insured work",
      "100% satisfaction guarantee",
    ],
    cta: "Choose Essential",
    popular: false,
  },
  {
    name: "Premium Property Wash",
    price: "329",
    desc: "Our most popular combination. Restores your siding and brightens your windows to perfection.",
    features: [
      "Full House Soft-Wash (Up to 2,500 sq ft)",
      "Exterior Window Washing (Up to 20 Windows)",
      "Algae & mildew preventative treatment",
      "Sills, tracks & screens detailing",
      "Landscaping pre-wet & post-rinse safety",
    ],
    cta: "Book Premium Bundle",
    popular: true,
  },
  {
    name: "Ultimate Curb Appeal",
    price: "499",
    desc: "The complete top-to-bottom package to restore your home to its maximum value and cleanliness.",
    features: [
      "Full House Soft-Wash",
      "Complete Gutter Clear-out & Rinse",
      "Exterior Window Washing (Whole House)",
      "Driveway & Front Walkway Pressure Wash",
      "Post-treatment weed/algae inhibitor spray",
    ],
    cta: "Go Ultimate",
    popular: false,
  },
];

const ALACARTE = [
  { icon: Sparkles, name: "Window Cleaning", price: "149", unit: "starting rate", desc: "Interior & exterior cleaning, screens, sills, and tracks." },
  { icon: Home, name: "House Soft-Wash", price: "229", unit: "starting rate", desc: "Low-pressure siding spray that kills mold, algae, and grime." },
  { icon: Droplets, name: "Pressure Washing", price: "179", unit: "starting rate", desc: "High-power commercial cleaning for driveways, sidewalks, and patios." },
  { icon: Shovel, name: "Gutter Cleaning", price: "129", unit: "starting rate", desc: "Hand-cleared gutters, downspout flushing, debris bagged and hauled." },
  { icon: Waves, name: "Roof Washing", price: "299", unit: "starting rate", desc: "Safe, shingle-preserving soft-wash treatment that eliminates black streaks." },
];

function PricingPage() {
  return (
    <main className="bg-background min-h-screen">
      {/* 1. Header Hero */}
      <section className="bg-brand-mint/40 py-20 text-center">
        <div className="container-x mx-auto max-w-screen-xl px-4 sm:px-8">
          <MotionFadeIn>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-brand-green-deep">Pricing</p>
            <h1 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-brand-navy leading-none">
              Transparent, Honest Pricing
            </h1>
            <p className="mt-6 mx-auto max-w-2xl text-base sm:text-lg text-brand-navy/70 leading-relaxed">
              Every home is unique. We provide clear, starting rates and packaged bundles to make premium property care accessible and simple.
            </p>
          </MotionFadeIn>
        </div>
      </section>

      {/* 2. Package Grid */}
      <section className="container-x mx-auto max-w-screen-xl px-4 sm:px-8 py-16">
        <MotionFadeIn>
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy">Popular Service Bundles</h2>
            <p className="mt-2 text-sm text-brand-navy/60">Save up to 15% when combining services into a bundle.</p>
          </div>
        </MotionFadeIn>

        <div className="grid lg:grid-cols-3 gap-8 items-stretch">
          {PACKAGES.map((pkg, i) => (
            <MotionFadeIn key={pkg.name} delay={i * 0.1} className="h-full">
              <div
                className={`relative flex flex-col justify-between h-full rounded-2xl p-6 sm:p-8 transition-all duration-300 ${
                  pkg.popular
                    ? "bg-brand-navy text-white ring-2 ring-brand-blue/30 border-l-4 border-brand-blue"
                    : "bg-white text-brand-navy ring-1 ring-brand-navy/10 hover:shadow-card"
                }`}
              >
                <div>
                  <h3 className="font-display text-2xl font-black">{pkg.name}</h3>
                  <p className={`mt-2 text-sm ${pkg.popular ? "text-white/80" : "text-brand-navy/60"}`}>{pkg.desc}</p>

                  <div className="mt-6 flex items-baseline">
                    <span className="text-sm font-bold opacity-80">$</span>
                    <span className="text-5xl font-black tracking-tight">{pkg.price}</span>
                    <span className="text-sm font-bold opacity-80 ml-2">starting rate</span>
                  </div>

                  <ul className="mt-8 space-y-4">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm">
                        <Check className={`size-5 shrink-0 ${pkg.popular ? "text-brand-mint" : "text-brand-blue"}`} />
                        <span className={pkg.popular ? "text-white/90" : "text-brand-navy/85"}>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4">
                  <Link
                    to="/contact"
                    className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-4 text-sm font-bold transition-all cursor-pointer ${
                      pkg.popular
                        ? "bg-white text-brand-navy shadow-soft hover:bg-brand-mint"
                        : "bg-brand-navy text-white shadow-soft hover:bg-brand-green-deep"
                    }`}
                  >
                    {pkg.cta} <ArrowRight className="size-4" />
                  </Link>
                </div>
              </div>
            </MotionFadeIn>
          ))}
        </div>
      </section>

      {/* 3. A La Carte Services */}
      <section className="bg-brand-mint/20 py-16">
        <div className="container-x mx-auto max-w-screen-xl px-4 sm:px-8">
          <MotionFadeIn>
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy">A La Carte Services</h2>
              <p className="mt-2 text-sm text-brand-navy/60">Need a single, specialized service? We offer transparent hourly or unit-based rates.</p>
            </div>
          </MotionFadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-4">
            {ALACARTE.map((item, i) => {
              const Icon = item.icon;
              return (
                <MotionFadeIn key={item.name} delay={i * 0.06}>
                  <div className="bg-white rounded-2xl p-5 ring-1 ring-brand-navy/5 shadow-soft h-full flex flex-col justify-between hover:shadow-card transition-shadow">
                    <div>
                      <div className="size-10 rounded-xl bg-brand-mint/45 flex items-center justify-center text-brand-navy mb-4">
                        <Icon className="size-5" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-brand-navy">{item.name}</h3>
                      <p className="mt-2 text-xs text-brand-navy/60 leading-relaxed">{item.desc}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-brand-navy/5">
                      <p className="text-xs text-brand-navy/50 capitalize">{item.unit}</p>
                      <p className="text-xl font-black text-brand-navy">${item.price}</p>
                    </div>
                  </div>
                </MotionFadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Pricing Factors & Buildup Info */}
      <section className="container-x mx-auto max-w-screen-xl px-4 sm:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          <MotionFadeIn>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-brand-navy leading-tight">
              What Factors Influence <br />Your Final Quote?
            </h2>
            <p className="mt-4 text-brand-navy/70 leading-relaxed">
              While starting rates fit standard 1-story homes with moderate dirt, our final quotes take into account details specific to your property structure and material condition.
            </p>
            <div className="mt-8 space-y-4">
              {[
                { title: "Stories & Height", desc: "Multi-story properties require safety rigging, ladders, and water-fed poles to reach upper gutters, siding, and glass safely." },
                { title: "Siding & Roof Material", desc: "Vinyl siding, cedar shake, asphalt shingles, and concrete surfaces require custom detergent blends and varying pressures." },
                { title: "Buildup & Growth Level", desc: "Heavy black mold or thick green moss requires chemical pre-treatment and longer dwell times to break down organic growth." },
              ].map((it) => (
                <div key={it.title} className="flex gap-4">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-blue/10 text-brand-blue font-bold text-xs mt-1">
                    ✓
                  </span>
                  <div>
                    <h4 className="font-bold text-brand-navy text-base">{it.title}</h4>
                    <p className="text-sm text-brand-navy/65 mt-1">{it.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </MotionFadeIn>

          <MotionFadeIn delay={0.1}>
            <div className="rounded-2xl bg-[linear-gradient(145deg,#ffffff,#f1f7ff)] p-6 sm:p-10 ring-1 ring-brand-blue/10 shadow-soft">
              <h3 className="font-display text-2xl font-black text-brand-navy">Get a Precise Quote</h3>
              <p className="mt-3 text-sm text-brand-navy/65 leading-relaxed">
                Send us a few property details and we will return a clear estimate with the recommended service scope.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-brand-navy text-white px-6 py-3.5 text-sm font-bold shadow-soft hover:bg-brand-green-deep transition"
                >
                  Request My Quote
                </Link>
                <a
                  href="tel:+16162231260"
                  className="inline-flex items-center justify-center rounded-full bg-white text-brand-navy border border-brand-navy/15 px-6 py-3.5 text-sm font-bold hover:bg-brand-mint/30 transition"
                >
                  Call Instead
                </a>
              </div>
            </div>
          </MotionFadeIn>
        </div>
      </section>
    </main>
  );
}
