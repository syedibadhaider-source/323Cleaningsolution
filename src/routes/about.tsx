import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Award, Heart, Leaf, ShieldCheck, Mail, Phone, MapPin, Clock } from "lucide-react";
import { MotionFadeIn } from "@/components/site/MotionFadeIn";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import { useRef } from "react";
import teamImg from "@/assets/about-team-hero.png";
import workImg from "@/assets/hero.jpg";
import { BRAND } from "@/lib/site/data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About 323 Cleaning Solutions | West Michigan Exterior Cleaning" },
      { name: "description", content: "Locally owned and operated. Meet the team behind West Michigan's premium exterior cleaning service." },
      { property: "og:title", content: "About 323 Cleaning Solutions" },
      { property: "og:description", content: "Locally owned. Eco-safe. Obsessively detailed. Meet the team behind 323." },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  { icon: Heart, t: "Respectful Crew", d: "Uniformed technicians, clear communication, and careful work around landscaping, trim, windows, and outdoor furniture." },
  { icon: Leaf, t: "Surface-Safe Methods", d: "Soft-wash chemistry and controlled pressure matched to the material instead of a one-setting-fits-all approach." },
  { icon: ShieldCheck, t: "Licensed & Insured", d: "Every project is backed by proper coverage, documented scope, and a satisfaction-first walkthrough." },
  { icon: Award, t: "Clean Finish Standard", d: "We focus on the details homeowners notice: edges, frames, tracks, runoff areas, and post-job cleanup." },
];

const STEPS = [
  { t: "Straightforward Estimates", d: "We price the actual scope: height, access, surface type, buildup level, and the services requested. No vague bundles or surprise add-ons." },
  { t: "Prepared Before Arrival", d: "The crew shows up with the right detergents, hoses, ladders, and surface tools so the work can be completed efficiently and safely." },
  { t: "Protection Comes First", d: "Plants are rinsed, delicate areas are checked, and pressure is adjusted before the first pass touches siding, glass, concrete, or roofing." },
  { t: "Final Walkthrough", d: "We review the work, handle touchups, and leave the property neat so the only thing you notice is the finished clean." },
];

const STANDARDS = ["Soft-Wash Siding", "Pure-Water Windows", "Gutter Flush", "Concrete Surface Cleaning", "Plant-Safe Rinsing", "Photo Documentation"];

function AboutPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-cream pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="container-x mx-auto max-w-screen-2xl">
          <div className="grid lg:grid-cols-[1fr_0.92fr] gap-10 lg:gap-14 items-center">
            <MotionFadeIn>
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-brand-blue">
                About Us
              </span>
              <h1 className="mt-4 text-4xl md:text-5xl lg:text-6xl font-bold text-brand-navy font-display leading-[1.05] max-w-3xl">
                Local exterior cleaning with a sharper standard.
              </h1>
              <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-brand-navy/72">
                323 Cleaning Solutions serves West Michigan homeowners who want their property handled carefully, priced clearly, and finished properly. We specialize in window cleaning, soft-washing, pressure washing, gutters, roof treatments, and exterior maintenance.
              </p>
              <div className="mt-7 grid max-w-xl grid-cols-3 gap-2 sm:gap-3">
                {["Licensed", "Insured", "Local"].map((item) => (
                  <div key={item} className="rounded-xl bg-white px-3 py-3 text-center shadow-soft ring-1 ring-brand-navy/10 sm:px-4">
                    <p className="text-xs font-black uppercase tracking-[0.12em] text-brand-navy sm:text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </MotionFadeIn>
            <MotionFadeIn delay={0.1} className="hidden md:block">
              <div className="overflow-hidden rounded-2xl shadow-elevated ring-1 ring-brand-navy/10 aspect-[16/11]">
                <img src={teamImg} alt="The 323 Cleaning team at work" className="w-full h-full object-cover" />
              </div>
            </MotionFadeIn>
          </div>
        </div>
      </section>

      {/* MISSION & VALUES */}
      <section className="bg-cream pb-14 md:pb-24">
        <div className="container-x mx-auto max-w-screen-2xl">
          <MotionFadeIn>
            <h2 className="text-center text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy font-display">
              What We Stand Behind
            </h2>
            <p className="mt-5 mx-auto max-w-2xl text-center text-muted-foreground leading-relaxed">
              Clean results matter, but so does the way the job is handled. Our work is built around careful preparation, honest expectations, and a finish that looks good after the crew leaves.
            </p>
          </MotionFadeIn>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:mt-14 lg:grid-cols-4 lg:gap-5">
            {VALUES.map((v, i) => (
              <MotionFadeIn key={v.t} delay={i * 0.08}>
                <div className="h-full rounded-2xl bg-white p-5 shadow-card ring-1 ring-brand-navy/10 transition-transform hover:-translate-y-1 sm:p-6">
                  <div className="size-12 rounded-2xl bg-white text-brand-navy flex items-center justify-center shadow-soft">
                    <v.icon className="size-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-brand-navy">{v.t}</h3>
                  <p className="mt-2 text-sm text-brand-navy/70 leading-relaxed">{v.d}</p>
                </div>
              </MotionFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* INTEGRITY TIMELINE */}
      <section className="relative overflow-hidden bg-background py-14 md:py-28">
        {/* decorative leaves */}
        <Leaf className="absolute left-[12%] top-16 hidden size-12 -rotate-12 text-brand-green/20 md:block" />
        <Leaf className="absolute right-[14%] top-24 hidden size-10 rotate-45 text-brand-green/20 md:block" />

        <div className="container-x mx-auto max-w-screen-2xl">
          <MotionFadeIn>
            <div className="text-center">
              <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-brand-blue">
                Why Homeowners Call Us Back
              </span>
              <h2 className="mt-4 text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy font-display max-w-3xl mx-auto leading-[1.1]">
                A simple process, handled carefully.
              </h2>
            </div>
          </MotionFadeIn>

          <IntegrityTimeline />
        </div>
      </section>

      {/* TEAM AT WORK */}
      <section className="container-x mx-auto hidden max-w-screen-2xl py-16 md:block">
        <div className="relative aspect-[16/8] md:aspect-[16/6] w-full overflow-hidden rounded-2xl shadow-elevated ring-1 ring-brand-navy/10">
          <img src={workImg} alt="323 Cleaning technicians at work" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/30 via-transparent to-transparent" />
        </div>
      </section>

      {/* SERVICE STANDARDS */}
      <section className="container-x mx-auto max-w-screen-2xl py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-10 items-end">
          <MotionFadeIn>
            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.25em] uppercase text-brand-blue">
              How We Work
            </span>
            <h2 className="mt-3 text-3xl md:text-4xl lg:text-5xl font-bold text-brand-navy font-display leading-[1.1]">
              Practical standards on every visit.
            </h2>
          </MotionFadeIn>
          <MotionFadeIn delay={0.1}>
            <p className="text-muted-foreground leading-relaxed">
              These are the details that keep an exterior cleaning job from feeling rushed: correct method, controlled pressure, protected landscaping, and documentation where it matters.
            </p>
          </MotionFadeIn>
        </div>

        <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 items-center">
          {STANDARDS.map((l) => (
            <div
              key={l}
              className="min-h-20 rounded-xl border border-border/60 bg-card flex items-center justify-center px-4 text-center text-sm text-brand-navy/70 font-semibold hover:text-brand-navy hover:border-brand-navy/30 transition-colors"
            >
              {l}
            </div>
          ))}
        </div>
      </section>

      {/* WOW CTA BAND */}
      <section className="container-x mx-auto max-w-screen-2xl pb-14 md:pb-20">
        <div className="relative overflow-hidden rounded-2xl bg-brand-green-soft p-6 ring-1 ring-brand-navy/10 md:p-12">
          <Leaf className="absolute top-6 right-8 size-12 text-brand-green/30 rotate-12" />
          <div className="grid lg:grid-cols-2 gap-10 items-center relative">
            <div>
              <h3 className="text-3xl font-bold leading-[1.1] text-brand-navy font-display md:text-4xl">
                Ready for a careful exterior clean?
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-brand-navy/70 md:text-base">
                Tell us what needs attention and we will respond with a clear estimate, timing, and the best method for the surface.
              </p>
              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-navy text-white px-6 py-3 text-sm font-bold shadow-soft hover:bg-brand-blue transition-colors"
              >
                Get a Free Quote <ArrowRight className="size-4" />
              </Link>
            </div>
            <div>
              <div className="grid gap-5 text-sm sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-navy/60">Contact Info</p>
                  <p className="mt-2 flex items-start gap-2 text-brand-navy/80"><MapPin className="size-4 mt-0.5 text-brand-green" /> {BRAND.address}</p>
                  <p className="mt-2 flex items-center gap-2 text-brand-navy/80"><Phone className="size-4 text-brand-green" /> {BRAND.phone}</p>
                  <p className="mt-2 flex items-center gap-2 text-brand-navy/80"><Mail className="size-4 text-brand-green" /> {BRAND.email}</p>
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-navy/60">Working Hours</p>
                  <p className="mt-2 flex items-center gap-2 text-brand-navy/80"><Clock className="size-4 text-brand-green" /> Mon–Fri: 8:00 – 18:00</p>
                  <p className="mt-1 text-brand-navy/80 pl-6">Sat: 9:00 – 16:00</p>
                  <p className="mt-1 text-brand-navy/80 pl-6">Sun: Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function IntegrityTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 60%"],
  });
  const lineHeight = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"]), {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  return (
    <div ref={ref} className="relative mx-auto mt-10 max-w-5xl md:mt-20">
      {/* central vertical line — track */}
      <div
        className="absolute bottom-0 left-1/2 top-0 hidden w-[2px] -translate-x-1/2 rounded-full bg-brand-navy/10 md:block"
        aria-hidden
      />
      {/* central vertical line — progress fill */}
      <motion.div
        style={{ height: lineHeight }}
        className="absolute left-1/2 top-0 hidden w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-brand-blue/70 via-brand-blue to-brand-blue shadow-[0_0_12px_rgba(59,130,246,0.45)] md:block"
        aria-hidden
      />

      <div className="flex flex-col gap-4 md:gap-24">
        {STEPS.map((s, i) => {
          const left = i % 2 === 0;
          // Per-step active state — only the step in the viewport-center band is active.
          const stepRef = useRef<HTMLDivElement>(null);
          const isActive = useInView(stepRef, { margin: "-45% 0px -45% 0px" });
          const ACTIVE_BG = "oklch(0.55 0.18 255)"; // brand blue
          const INACTIVE_BG = "#ffffff";
          const ACTIVE_TITLE = "#ffffff";
          const INACTIVE_TITLE = "oklch(0.22 0.05 255)"; // brand navy
          const ACTIVE_BODY = "rgba(255,255,255,0.92)";
          const INACTIVE_BODY = "oklch(0.45 0.03 255)"; // muted navy
          const trans = { duration: 0.35, ease: "easeOut" as const };
          const Card = (
            <motion.div
              initial={false}
              animate={{
                backgroundColor: isActive ? ACTIVE_BG : INACTIVE_BG,
                boxShadow: isActive
                  ? "0 20px 40px -20px rgba(59,130,246,0.55)"
                  : "0 8px 24px -16px rgba(15,23,42,0.18)",
              }}
              transition={trans}
              className="rounded-2xl border border-border/60 p-5 md:p-7"
            >
              <motion.h3
                initial={false}
                animate={{ color: isActive ? ACTIVE_TITLE : INACTIVE_TITLE }}
                transition={trans}
                className="text-xl font-bold"
              >
                {s.t}
              </motion.h3>
              <motion.p
                initial={false}
                animate={{ color: isActive ? ACTIVE_BODY : INACTIVE_BODY }}
                transition={trans}
                className="mt-3 text-sm leading-relaxed"
              >
                {s.d}
              </motion.p>
            </motion.div>
          );
          return (
            <MotionFadeIn key={s.t} delay={i * 0.08}>
              <div ref={stepRef} className="relative md:grid md:grid-cols-2 md:gap-12 items-start">
                {/* numbered node */}
                <div className="hidden md:flex absolute left-1/2 top-6 -translate-x-1/2 items-center justify-center">
                  {/* inactive ring (always visible) */}
                  <span className="absolute size-8 rounded-full bg-background ring-2 ring-brand-navy/15" />
                  {/* active filled node */}
                  <motion.span
                    animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.6 }}
                    transition={trans}
                    className="absolute size-8 rounded-full bg-brand-blue ring-4 ring-background shadow-[0_0_0_4px_rgba(59,130,246,0.22)]"
                  />
                  <span className="relative text-[11px] font-extrabold text-brand-navy z-10">
                    <motion.span animate={{ opacity: isActive ? 0 : 1 }} transition={trans} className="absolute inset-0 flex items-center justify-center">
                      {i + 1}
                    </motion.span>
                    <motion.span animate={{ opacity: isActive ? 1 : 0 }} transition={trans} className="absolute inset-0 flex items-center justify-center text-white">
                      {i + 1}
                    </motion.span>
                    <span className="opacity-0">{i + 1}</span>
                  </span>
                </div>

                {left ? (
                  <>
                    <div className="md:pr-10">{Card}</div>
                    <div />
                  </>
                ) : (
                  <>
                    <div />
                    <div className="md:pl-10">{Card}</div>
                  </>
                )}
              </div>
            </MotionFadeIn>
          );
        })}
      </div>
    </div>
  );
}
