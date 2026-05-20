import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Phone,
  Star,
  ShieldCheck,
  Leaf,
  Home,
  Building2,
  Sparkles,
  ChevronDown,
  ChevronRight,
  Calendar,
  Check,
  Mail,
  MapPin,
  Truck,
  Droplets,
  Shovel,
} from "lucide-react";
import { useState, useEffect, useCallback, type ComponentType } from "react";

import heroImg from "@/assets/323/hero-slide-home.png";
import heroImg2 from "@/assets/323/hero-slide-wash.png";
import heroImg3 from "@/assets/323/hero-slide-team.png";
import logo323 from "@/assets/logo-323.png";
import transformImg from "@/assets/323/svc-house.jpg";
import teamImg from "@/assets/clany-team-323.jpg";
import estimateImg from "@/assets/323/svc-concrete.jpg";
import beforeImg from "@/assets/clany-before.jpg";
import afterImg from "@/assets/clany-after.jpg";
import blog1 from "@/assets/323/gallery-4.jpg";
import blog2 from "@/assets/323/gallery-5.jpg";
import svcWindow from "@/assets/323/svc-window.jpg";
import svcHouseWash from "@/assets/323/svc-house.jpg";
import svcPressure from "@/assets/323/svc-pressure.jpg";
import svcGutter from "@/assets/323/svc-gutter.jpg";

import { MotionFadeIn } from "@/components/site/MotionFadeIn";
import { BeforeAfterSlider } from "@/components/site/BeforeAfterSlider";
import { CountUp } from "@/components/site/CountUp";
import { GoogleReviewsCarousel } from "@/components/site/GoogleReviewsCarousel";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BRAND, AREAS, TRANSFORMATIONS } from "@/lib/site/data";
import baDB from "@/assets/ba-driveway-before.jpg";
import baDA from "@/assets/ba-driveway-after.jpg";
import baHB from "@/assets/ba-house-before.jpg";
import baHA from "@/assets/ba-house-after.jpg";
import baWB from "@/assets/ba-window-before.jpg";
import baWA from "@/assets/ba-window-after.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "323 Cleaning Solutions — #1 House & Office Cleaning in West Michigan" },
      {
        name: "description",
        content:
          "Vetted, 5-star rated home and office cleaning across West Michigan. Recurring or one-time — get your free quote today.",
      },
      { property: "og:title", content: "323 Cleaning Solutions — West Michigan Cleaning Service" },
      {
        property: "og:description",
        content:
          "Get your home sparkling with 323 Cleaning Solutions — trusted West Michigan cleaning pros. Recurring discounts available.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Services />
      <div className="hidden md:block">
        <Transform />
        <HowItWorks />
      </div>
      <TransformationsTeaser />
      <div className="hidden lg:block">
        <Difference />
        <GreenBand />
      </div>
      <Estimate />
      <FAQ />
      <div className="hidden lg:block">
        <ServiceAreas />
        <BlogTeaser />
        <ContactPanel />
      </div>
    </>
  );
}

/* ============== SHARED: Simple Icon Wrapper ============== */
function SimpleIcon({
  Icon,
  className = "size-10",
}: {
  Icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  className?: string;
}) {
  return (
    <span className={`flex items-center justify-center rounded-xl bg-brand-blue/10 text-brand-blue ${className}`}>
      <Icon className="size-5" strokeWidth={1.8} />
    </span>
  );
}

/* ============== FORM HELPERS ============== */
function Field({
  placeholder,
  type = "text",
  value,
  onChange,
  required = false,
}: {
  placeholder: string;
  type?: string;
  value?: string;
  onChange?: (val: string) => void;
  required?: boolean;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      required={required}
      className="w-full lg:w-auto flex-1 h-[46px] rounded-lg bg-gray-50 px-4 text-sm text-brand-navy placeholder:text-gray-400 border border-gray-200 outline-none focus:border-brand-navy/30 focus:ring-1 focus:ring-brand-navy/10 transition"
    />
  );
}

function DarkField({
  placeholder,
  type = "text",
  value,
  onChange,
  required = false,
}: {
  placeholder: string;
  type?: string;
  value?: string;
  onChange?: (val: string) => void;
  required?: boolean;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange?.(e.target.value)}
      required={required}
      className="w-full lg:w-auto flex-1 h-[46px] rounded-lg bg-white/10 backdrop-blur px-4 text-sm text-white placeholder:text-white/50 border border-white/15 outline-none focus:border-brand-blue/50 focus:ring-1 focus:ring-brand-blue/20 transition"
    />
  );
}

function Select({
  options,
  value,
  onChange,
}: {
  options: string[];
  value?: string;
  onChange?: (val: string) => void;
}) {
  return (
    <div className="relative flex-1 lg:w-auto">
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full h-[46px] appearance-none rounded-lg bg-gray-50 px-4 pr-10 text-sm text-brand-navy border border-gray-200 outline-none focus:border-brand-navy/30 transition"
      >
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-gray-400 pointer-events-none" />
    </div>
  );
}

function DarkSelect({
  options,
  value,
  onChange,
}: {
  options: string[];
  value?: string;
  onChange?: (val: string) => void;
}) {
  return (
    <div className="relative flex-1 lg:w-auto">
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="w-full h-[46px] appearance-none rounded-lg bg-white/10 backdrop-blur px-4 pr-10 text-sm text-white border border-white/15 outline-none focus:border-brand-blue/50 transition"
      >
        {options.map((o) => (
          <option key={o} value={o} className="text-brand-navy bg-white">
            {o}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-white/50 pointer-events-none" />
    </div>
  );
}

/* ============== 1. HERO — Cinematic 3-Slide ============== */
const HERO_SLIDES = [
  {
    image: heroImg,
    position: "center 36%",
    tag: "Exterior Cleaning",
    headline: "Pristine exteriors,\nevery season.",
    sub: "Soft-wash, window, and pressure cleaning — West Michigan's most trusted team.",
  },
  {
    image: heroImg2,
    position: "center 40%",
    tag: "House Washing",
    headline: "Your home deserves\nto shine.",
    sub: "Gentle low-pressure methods that protect your siding while removing years of grime.",
  },
  {
    image: heroImg3,
    position: "center 30%",
    tag: "Meet the Team",
    headline: "Local pros,\nreal results.",
    sub: "Licensed, insured, and background-checked technicians who care about your property.",
  },
];

function Hero() {
  const [current, setCurrent] = useState(0);
  const [name, setName] = useState("");
  const [service, setService] = useState("Window Cleaning");
  const [stories, setStories] = useState("2 Stories");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [zip, setZip] = useState("");

  // Auto-rotate slides every 6s
  const next = useCallback(() => setCurrent((c) => (c + 1) % HERO_SLIDES.length), []);
  useEffect(() => {
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [next]);

  const slide = HERO_SLIDES[current];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert("Please fill in your Name, Email, and Phone number.");
      return;
    }
    const subject = encodeURIComponent(`Quick Quote Request — ${service}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Zip Code: ${zip || "Not provided"}`,
        `Service Needed: ${service}`,
        `Home Stories: ${stories}`,
      ].join("\n")
    );
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section className="relative">
      {/* Full-viewport hero */}
      <div className="relative flex min-h-[88svh] flex-col justify-end md:min-h-[100svh]">
        {/* Stacked slide images with crossfade */}
        {HERO_SLIDES.map((s, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-[1.4s] ease-in-out"
            style={{ opacity: i === current ? 1 : 0 }}
          >
            <img
              src={s.image}
              alt=""
              className="absolute inset-0 w-full h-full object-cover"
              style={{ objectPosition: s.position }}
              width={1920}
              height={1080}
            />
          </div>
        ))}

        {/* Dark cinematic overlay — heavier at bottom for text */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

        {/* Content — small, bottom-left, premium editorial feel */}
        <div className="relative container-x mx-auto max-w-screen-2xl w-full pb-8 pt-36 sm:pb-14 sm:pt-48">
          <div className="max-w-xl">
            {/* Slide tag */}
            <motion.p
              key={`tag-${current}`}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="text-[11px] font-semibold tracking-[0.25em] uppercase text-brand-blue mb-4"
            >
              {slide.tag}
            </motion.p>

            {/* Headline — intentionally smaller, editorial */}
            <motion.h1
              key={`h-${current}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-[1.1] whitespace-pre-line"
            >
              {slide.headline}
            </motion.h1>

            {/* Subtext */}
            <motion.p
              key={`sub-${current}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-4 text-sm sm:text-base text-white/60 max-w-md leading-relaxed"
            >
              {slide.sub}
            </motion.p>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#quote-bar"
                className="hidden items-center gap-2 rounded-full bg-brand-blue px-7 py-3 text-sm font-bold text-white shadow-accent transition hover:opacity-90 md:inline-flex btn-shimmer"
              >
                Get Free Quote <ArrowRight className="size-4" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-blue px-6 py-3 text-sm font-bold text-white shadow-accent transition hover:opacity-90 md:hidden"
              >
                Get Free Quote <ArrowRight className="size-4" />
              </Link>
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur text-white border border-white/15 px-6 py-3 text-sm font-medium hover:bg-white/20 transition"
              >
                <Phone className="size-4" /> {BRAND.phone}
              </a>
            </div>
          </div>

          {/* Slide indicators + stats — bottom bar */}
          <div className="mt-10 flex items-end justify-between gap-6">
            {/* Slide dots */}
            <div className="flex items-center gap-2">
              {HERO_SLIDES.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setCurrent(i)}
                  className={`transition-all duration-500 rounded-full ${
                    i === current
                      ? "w-8 h-1.5 bg-brand-blue"
                      : "w-1.5 h-1.5 bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
              <span className="ml-3 text-xs text-white/40 tabular-nums font-medium">
                {String(current + 1).padStart(2, "0")} / {String(HERO_SLIDES.length).padStart(2, "0")}
              </span>
            </div>

            {/* Glassmorphic stat chips */}
            <div className="hidden sm:flex items-center gap-4">
              {[
                { value: "500+", label: "Homes" },
                { value: "4.9★", label: "Google" },
                { value: "100%", label: "Guaranteed" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl bg-white/8 backdrop-blur border border-white/10 px-4 py-2.5 text-center"
                >
                  <p className="font-display text-lg font-bold text-white leading-none">{s.value}</p>
                  <p className="text-[10px] text-white/50 tracking-wider uppercase mt-1">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Dark navy inline quote bar */}
      <div id="quote-bar" className="relative hidden bg-brand-navy md:block">
        <div className="container-x mx-auto max-w-screen-2xl py-5">
          <form
            onSubmit={handleSubmit}
            className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3"
          >
            <DarkField placeholder="Name" value={name} onChange={setName} required />
            <DarkSelect
              options={["Window Cleaning", "House Soft-Wash", "Pressure Washing", "Gutter Cleaning", "Roof Washing", "Deck & Fence Cleaning", "Multiple Services"]}
              value={service}
              onChange={setService}
            />
            <DarkSelect
              options={["1 Story", "2 Stories", "3+ Stories"]}
              value={stories}
              onChange={setStories}
            />
            <DarkField placeholder="Email" type="email" value={email} onChange={setEmail} required />
            <DarkField placeholder="Phone" type="tel" value={phone} onChange={setPhone} required />
            <DarkField placeholder="Zip Code" value={zip} onChange={setZip} />
            <button
              type="submit"
              className="shrink-0 rounded-xl bg-brand-blue text-white font-bold px-8 py-3.5 text-sm shadow-accent hover:opacity-90 transition cursor-pointer whitespace-nowrap"
            >
              Get Quote
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ============== 2. TRUST STRIP ============== */
function TrustStrip() {
  const badges = [
    { icon: ShieldCheck, text: "Licensed & Insured" },
    { icon: Star, text: "5-Star Google Rating" },
    { icon: Leaf, text: "Eco-Safe Products" },
    { icon: Check, text: "100% Satisfaction" },
  ];

  return (
    <section className="bg-brand-navy border-t border-white/5">
      <div className="container-x mx-auto max-w-screen-2xl py-3 sm:py-5">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-10 sm:gap-y-3">
          {badges.map((b) => (
            <div key={b.text} className="flex items-center gap-2.5 text-white/80">
              <b.icon className="size-4 text-brand-blue" strokeWidth={2} />
              <span className="text-xs font-medium tracking-wide sm:text-sm">{b.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== 3. SERVICES — Premium Card Grid ============== */
function Services() {
  const items = [
    {
      icon: Sparkles,
      title: "Window Cleaning",
      desc: "Streak-free interior and exterior window cleaning for crystal-clear views every season.",
      image: svcWindow,
      metric: "Crystal-clear finish",
      slug: "/services/window-cleaning",
    },
    {
      icon: Home,
      title: "House Soft-Wash",
      desc: "Gentle low-pressure wash that lifts dirt, algae, and mildew without damaging siding.",
      image: svcHouseWash,
      metric: "Siding-safe process",
      slug: "/services/house-washing",
    },
    {
      icon: Droplets,
      title: "Pressure Washing",
      desc: "Heavy-duty cleaning for driveways, sidewalks, patios, and concrete surfaces.",
      image: svcPressure,
      metric: "Concrete revival",
      slug: "/services/pressure-washing",
    },
    {
      icon: Shovel,
      title: "Gutter Cleaning",
      desc: "Complete gutter clear-outs plus exterior brightening for a like-new finish.",
      image: svcGutter,
      metric: "Flow restored",
      slug: "/services/gutter-cleaning",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="container-x mx-auto max-w-screen-2xl py-14 md:py-28">
        <MotionFadeIn>
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1fr] lg:items-end">
            <div>
              <p className="text-xs font-black tracking-[0.24em] uppercase text-brand-blue">Our Services</p>
              <h2 className="mt-3 max-w-3xl font-display text-4xl font-black leading-[1.02] text-brand-navy sm:text-5xl lg:text-6xl">
                Exterior cleaning built for a showroom finish.
              </h2>
            </div>
            <div className="hidden gap-3 sm:grid sm:grid-cols-3">
              {[
                ["5-star", "rated local crew"],
                ["Insured", "on every project"],
                ["24 hr", "quote response"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-brand-navy/10 bg-[var(--section-warm)] px-5 py-4">
                  <p className="font-display text-2xl font-black leading-none text-brand-navy">{value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-navy/45">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </MotionFadeIn>

        <div className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-5 xl:grid-cols-4">
        {items.map((s, i) => (
          <MotionFadeIn key={s.title} delay={i * 0.08}>
            <article className="group grid h-full grid-cols-[7.5rem_1fr] overflow-hidden rounded-2xl bg-white text-brand-navy shadow-card ring-1 ring-brand-navy/10 transition-all duration-500 hover:-translate-y-1 hover:shadow-elevated sm:grid-cols-[10rem_1fr] md:flex md:min-h-[28rem] md:flex-col">
              <div className="relative min-h-full overflow-hidden md:h-56 md:min-h-0 xl:h-52">
                <img
                  src={s.image}
                  alt={s.title}
                  loading="lazy"
                  width={640}
                  height={480}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/55 via-transparent to-transparent" />
                <div className="absolute left-4 top-4 hidden items-center gap-2 md:flex">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-white/95 text-brand-blue shadow-soft backdrop-blur">
                    <s.icon className="size-5" strokeWidth={1.8} />
                  </span>
                  <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-brand-navy shadow-soft backdrop-blur">
                    {s.metric}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4 sm:p-5 md:p-6">
                <div>
                  <h3 className="font-display text-xl font-black leading-tight text-brand-navy md:text-2xl">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-brand-navy/70 md:mt-3 md:text-[15px]">
                    {s.desc}
                  </p>
                </div>

                <Link
                  to={s.slug}
                  className="mt-4 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-brand-navy px-4 text-xs font-black text-white shadow-soft transition-all hover:-translate-y-0.5 hover:bg-brand-blue md:mt-7 md:h-11 md:text-sm"
                >
                  View service <ArrowRight className="size-4" />
                </Link>
              </div>
            </article>
          </MotionFadeIn>
        ))}
        </div>
      </div>
    </section>
  );
}

/* ============== 4. TRANSFORM — Offset Asymmetric Layout ============== */
function Transform() {
  const benefits = [
    { num: "01", label: "Fully Licensed & Insured", desc: "Complete liability and workers' comp coverage on every job — your property is always protected." },
    { num: "02", label: "Safe Soft-Wash Technology", desc: "Low-pressure washing with eco-safe detergents — no damage to siding or landscaping." },
    { num: "03", label: "Meticulous Attention to Detail", desc: "Frames, tracks, edges — we handle the spots most crews skip." },
  ];

  return (
    <section className="bg-[var(--section-warm)]">
      <div className="container-x mx-auto max-w-screen-2xl py-20 md:py-28">
        <div className="grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-20 items-center">
          <MotionFadeIn>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-brand-blue">Who we are</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.05] text-brand-navy">
              Restore Your Home's <br /> Curb Appeal
            </h2>
            <p className="mt-5 text-[15px] text-brand-navy/70 leading-relaxed max-w-lg">
              From sparkling windows to mildew-free siding, our team restores your property's shine
              with professional-grade care.
            </p>

            {/* Numbered benefits with vertical connector */}
            <div className="mt-10 relative">
              {/* Vertical line */}
              <div className="absolute left-5 top-0 bottom-0 w-px bg-brand-navy/10" />

              <div className="space-y-8">
                {benefits.map((b) => (
                  <div key={b.num} className="flex items-start gap-6 relative">
                    <span className="relative z-10 font-display text-5xl font-black text-brand-blue/15 leading-none select-none shrink-0 w-10 text-center">
                      {b.num}
                    </span>
                    <div className="pt-2">
                      <p className="font-display text-base font-bold text-brand-navy">{b.label}</p>
                      <p className="mt-1 text-sm text-brand-navy/60 leading-relaxed">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-2 text-sm font-semibold text-brand-blue hover:text-brand-navy transition-colors"
            >
              About our process <ArrowRight className="size-4" />
            </Link>
          </MotionFadeIn>

          <MotionFadeIn delay={0.1}>
            <div className="relative lg:-mt-8">
            <div className="rounded-2xl overflow-hidden shadow-elevated aspect-[16/10] lg:aspect-[5/4]">
              <img src={transformImg} alt="Professional exterior house washing" className="w-full h-full object-cover" loading="lazy" width={1280} height={960} />
            </div>
            </div>
          </MotionFadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============== 5. HOW IT WORKS — Timeline ============== */
function HowItWorks() {
  const steps = [
    {
      icon: Calendar,
      num: "01",
      title: "Request a Quote",
      text: "Request a quote online or by phone — takes under a minute.",
    },
    {
      icon: Check,
      num: "02",
      title: "Get a Clear Estimate",
      text: "We send a transparent, itemized estimate within 24 hours. No hidden fees.",
    },
    {
      icon: Sparkles,
      num: "03",
      title: "Property Transformed",
      text: "Our insured team arrives on time and restores your property's shine.",
    },
  ];

  return (
    <section className="container-x mx-auto max-w-screen-2xl py-20 md:py-28">
      <MotionFadeIn>
        <p className="text-center text-xs font-bold tracking-[0.22em] uppercase text-brand-blue">The Process</p>
        <h2 className="mt-3 text-center font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-brand-navy">
          How It Works
        </h2>
      </MotionFadeIn>

      <div className="relative mt-16 max-w-5xl mx-auto">
        {/* Connecting line */}
        <div className="hidden md:block absolute top-16 left-[16.67%] right-[16.67%] h-px bg-brand-navy/10" />

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex md:grid md:grid-cols-3 gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-4 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
          {steps.map((s, i) => (
            <MotionFadeIn key={s.title} delay={i * 0.12}>
              <div className="text-center min-w-[280px] md:min-w-0 snap-center">
                {/* Large background step number */}
                <div className="relative mx-auto mb-1">
                  <span className="block text-8xl font-display font-black text-brand-navy/[0.06] leading-none select-none">
                    {s.num}
                  </span>
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 inline-flex size-14 items-center justify-center rounded-2xl bg-brand-blue/10 text-brand-blue ring-4 ring-white">
                    <s.icon className="size-6" strokeWidth={1.6} />
                  </span>
                </div>
                <p className="mt-6 text-xs font-bold tracking-widest uppercase text-brand-blue mb-2">Step {s.num}</p>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-brand-navy">{s.title}</h3>
                <p className="mt-3 text-sm text-brand-navy/65 leading-relaxed max-w-xs mx-auto">{s.text}</p>
              </div>
            </MotionFadeIn>
          ))}
        </div>
      </div>

      <div className="mt-14 text-center">
        <Link
          to="/contact"
          className="inline-flex items-center gap-2 rounded-full bg-brand-navy text-white px-9 py-4 text-sm font-bold shadow-soft hover:bg-brand-blue transition-colors"
        >
          Book Your Service <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}

/* ============== 6. TRANSFORMATIONS — Premium Before/After Carousel ============== */
function TransformationsTeaser() {
  const IMG: Record<string, string> = {
    "ba-driveway-before": baDB,
    "ba-driveway-after": baDA,
    "ba-house-before": baHB,
    "ba-house-after": baHA,
    "ba-window-before": baWB,
    "ba-window-after": baWA,
  };
  const items = TRANSFORMATIONS;
  const [active, setActive] = useState(0);
  const current = items[active];

  return (
    <section className="relative container-x mx-auto max-w-screen-2xl py-12 md:py-20">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
        <MotionFadeIn>
          <p className="text-xs font-bold tracking-[0.24em] uppercase text-brand-navy/60">
            Real Jobs · Real Results
          </p>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl font-bold leading-[1.05] text-brand-navy max-w-2xl">
            Before &amp; after, <span className="text-brand-blue">drag the slider</span>.
          </h2>
          <p className="mt-4 text-brand-navy/70 max-w-xl text-[15px] leading-relaxed">
            Every project documented. Slide through actual West Michigan homes our team has transformed — no stock photos, no staging.
          </p>
        </MotionFadeIn>
        <Link
          to="/transformations"
          className="inline-flex items-center gap-2 rounded-full bg-brand-navy text-white px-7 py-3.5 text-sm font-bold shadow-soft hover:bg-brand-blue transition-colors self-start whitespace-nowrap"
        >
          View Full Gallery <ArrowRight className="size-4" />
        </Link>
      </div>

      {/* Featured slider with caption rail */}
      <MotionFadeIn>
        <div className="grid lg:grid-cols-[1.25fr_1fr] gap-6 lg:gap-10 items-stretch">
          {/* Featured slider */}
          <div className="relative">
              <div className="relative rounded-2xl overflow-hidden ring-1 ring-brand-navy/10 shadow-elevated">
                <BeforeAfterSlider
                key={current.slug}
                before={IMG[current.before] ?? baDB}
                after={IMG[current.after] ?? baDA}
                alt={current.label}
                priority={active === 0}
              />
            </div>
            {/* Floating customer review card over the "after" side */}
            {current.review && (
              <div
                key={`rev-${current.slug}`}
                  className="hidden sm:block absolute right-4 bottom-4 lg:right-6 lg:bottom-6 w-[min(20rem,68%)] rounded-xl bg-white/95 backdrop-blur ring-1 ring-brand-navy/10 shadow-elevated p-4 sm:p-5 animate-in fade-in slide-in-from-bottom-4 duration-500"
              >
                <svg viewBox="0 0 32 24" aria-hidden className="size-6 text-brand-navy/15 mb-2">
                  <path fill="currentColor" d="M9.6 0C4.3 0 0 4.3 0 9.6V24h12V12H6c0-3.3 2.7-6 6-6V0H9.6Zm20 0C24.3 0 20 4.3 20 9.6V24h12V12h-6c0-3.3 2.7-6 6-6V0h-2.4Z" />
                </svg>
	                <p className="font-display text-sm sm:text-[15px] leading-snug text-brand-navy font-semibold">
                  {current.review.quote}
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <img
                    src={current.review.photo}
                    alt={current.review.author}
                    className="size-9 rounded-full object-cover ring-2 ring-white shadow-soft"
                    loading="lazy"
                    width={72}
                    height={72}
                  />
                  <div className="leading-tight">
                    <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-brand-navy">
                      {current.review.author}
                    </p>
                    <p className="text-xs text-brand-navy/60">{current.review.role}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Caption + selector */}
	          <div className="flex flex-col justify-between gap-5">
            <div className="rounded-2xl bg-white p-5 shadow-card ring-1 ring-brand-navy/10 sm:p-8">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-navy bg-brand-silver rounded-full px-3 py-1.5">
                {current.service}
              </span>
              <h3 className="mt-4 font-display text-2xl sm:text-3xl font-bold leading-tight text-brand-navy">
                {current.label}
              </h3>
              <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-navy/70">
                <MapPin className="size-4" /> {current.location}
              </p>
              <p className="mt-4 text-[15px] leading-relaxed text-brand-navy/80">
                {current.caption}
              </p>

              <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-brand-navy/60 uppercase tracking-wider">
                <span className="h-px flex-1 bg-brand-navy/10" />
                <span>{String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
                <span className="h-px flex-1 bg-brand-navy/10" />
              </div>

              <div className="mt-5 flex gap-3">
                <button
                  type="button"
                  onClick={() => setActive((a) => (a - 1 + items.length) % items.length)}
                  className="inline-flex items-center justify-center size-11 rounded-full bg-brand-silver text-brand-navy hover:bg-brand-navy hover:text-white transition-colors"
                  aria-label="Previous transformation"
                >
                  <ArrowRight className="size-4 rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setActive((a) => (a + 1) % items.length)}
                  className="inline-flex items-center justify-center size-11 rounded-full bg-brand-navy text-white hover:bg-brand-blue transition-colors"
                  aria-label="Next transformation"
                >
                  <ArrowRight className="size-4" />
                </button>
                <Link
                  to="/transformations"
                  className="ml-auto inline-flex items-center gap-2 text-sm font-bold text-brand-navy hover:text-brand-blue transition-colors"
                >
                  See all <ChevronRight className="size-4" />
                </Link>
              </div>
            </div>

            {/* Thumbnail rail */}
            <div className="hidden grid-cols-3 gap-2.5 sm:grid">
              {items.map((it, i) => {
                const isActive = i === active;
                return (
                  <button
                    type="button"
                    key={it.slug}
                    onClick={() => setActive(i)}
                    className={`group relative overflow-hidden rounded-xl aspect-[4/3] ring-2 transition-all ${
                      isActive
                        ? "ring-brand-navy shadow-soft scale-[1.02]"
                        : "ring-transparent opacity-70 hover:opacity-100 hover:ring-brand-navy/30"
                    }`}
                    aria-label={`View ${it.label}`}
                    aria-pressed={isActive}
                  >
                    <img
                      src={IMG[it.after] ?? baHA}
                      alt={it.label}
                      className="absolute inset-0 w-full h-full object-cover"
                      loading="lazy"
                      decoding="async"
                      width={320}
                      height={240}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/0 to-transparent" />
                    <span className="absolute bottom-1.5 left-2 right-2 text-[10px] font-bold text-white text-left leading-tight line-clamp-1">
                      {it.service}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </MotionFadeIn>
    </section>
  );
}

/* ============== 7. DIFFERENCE — Dark Navy with 323 Watermark ============== */
function Difference() {
  const bullets = [
    "Licensed, bonded & fully insured",
    "Safe, low-pressure soft-wash methods",
    "100% satisfaction guarantee",
    "Before & after photos every job",
    "Transparent, itemized pricing",
  ];

  return (
    <section className="bg-brand-navy text-white overflow-hidden">
      <div className="container-x mx-auto max-w-screen-2xl py-20 md:py-28">
        <div className="relative grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* 323 watermark */}
          <div aria-hidden className="absolute -left-8 top-1/2 -translate-y-1/2 text-[12rem] sm:text-[16rem] font-black text-white/[0.03] leading-none select-none pointer-events-none">
            323
          </div>

          <MotionFadeIn>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-brand-blue">Why us</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-[1.05] text-white">
              The 323 Cleaning <br /> Difference
            </h2>
            <p className="mt-5 text-[15px] text-white/65 max-w-lg leading-relaxed">
              Local exterior cleaning experts who treat your home with care, using professional-grade equipment and eco-safe solutions.
            </p>
            <ul className="mt-8 space-y-4">
              {bullets.map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="flex size-7 items-center justify-center rounded-full bg-brand-blue text-white shrink-0">
                    <Check className="size-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-white/90 font-medium text-[15px]">{b}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/about"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-brand-blue text-white px-8 py-3.5 text-sm font-bold shadow-accent hover:opacity-90 transition"
            >
              About Our Team <ArrowRight className="size-4" />
            </Link>
          </MotionFadeIn>

          <MotionFadeIn delay={0.1}>
            <div className="relative lg:-mt-16">
              <div className="rounded-2xl overflow-hidden shadow-elevated aspect-[4/3]">
                <img src={teamImg} alt="323 Cleaning Solutions team at work" className="w-full h-full object-cover" loading="lazy" width={1280} height={960} />
              </div>
            </div>
          </MotionFadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============== 8. GREEN BAND (B/A + Testimonials) ============== */
function GreenBand() {
  return (
    <section className="px-3 sm:px-5 py-6">
      <div className="relative rounded-[2.5rem] bg-brand-navy text-white px-5 sm:px-8 lg:px-10 pt-8 pb-20 overflow-hidden">
        <div aria-hidden className="absolute top-0 right-0 size-64 rounded-full bg-white/5 blur-3xl" />
        <div aria-hidden className="absolute bottom-0 left-0 size-64 rounded-full bg-white/5 blur-3xl" />

        <div className="relative grid lg:grid-cols-2 gap-6 items-center">
          <MotionFadeIn>
            <div className="rounded-[1.5rem] bg-white p-2.5 shadow-elevated">
              <BeforeAfterSlider before={beforeImg} after={afterImg} alt="Before & after living room cleaning" />
            </div>
          </MotionFadeIn>

          <MotionFadeIn delay={0.1}>
            <div className="flex items-center gap-3">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15 p-2">
                <img src={logo323} alt="323 Cleaning Solutions" className="h-full w-auto object-contain" />
              </span>
              <p className="text-[11px] font-bold tracking-[0.22em] uppercase text-white/70">Testimonials</p>
            </div>
            <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold leading-[1.1]">
              Trusted by Homeowners <br /> Across West Michigan
            </h2>
            <div className="mt-4 flex items-center gap-3">
              <div className="flex items-center gap-0.5 text-brand-gold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-brand-gold stroke-brand-gold" />
                ))}
              </div>
              <span className="font-display text-xl font-bold">4.9</span>
              <span className="text-white/60 text-sm">on Google · 200+ reviews</span>
            </div>
            <p className="mt-2.5 text-sm text-white/70 max-w-md">
              Real, verified reviews from neighbors who trust 323 with their homes.
            </p>
            <a
              href="https://www.google.com/search?q=323+Cleaning+Solutions+West+Michigan+reviews"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-brand-gold hover:opacity-80 transition"
            >
              Read all reviews on Google →
            </a>
          </MotionFadeIn>
        </div>

        {/* Floating testimonial panel */}
        <div className="relative mt-6 w-full">
          <MotionFadeIn>
            <GoogleReviewsCarousel />
          </MotionFadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============== 9. ESTIMATE — Dramatic Full-Bleed Form ============== */
function Estimate() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("Window Cleaning");
  const [stories, setStories] = useState("2 Stories");
  const [email, setEmail] = useState("");
  const [zip, setZip] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      alert("Please fill in your Name, Email, and Phone number.");
      return;
    }
    const subject = encodeURIComponent(`Free Estimate Request — ${service}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Email: ${email}`,
        `Zip Code: ${zip || "Not provided"}`,
        `Service Needed: ${service}`,
        `Home Stories: ${stories}`,
      ].join("\n")
    );
    window.location.href = `mailto:${BRAND.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="quick-quote" className="relative">
      {/* Full-bleed background */}
      <div className="relative min-h-0 md:min-h-[560px]">
        <img src={estimateImg} alt="323 Cleaning Solutions professional concrete cleaning work" className="absolute inset-0 w-full h-full object-cover" loading="lazy" width={1280} height={960} />
        {/* Navy overlay on left, transparent on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-brand-navy/85 via-brand-navy/50 to-black/20" />

        <div className="relative container-x mx-auto max-w-screen-2xl py-12 md:py-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            {/* Left — headline */}
            <MotionFadeIn>
              <div className="max-w-lg">
                <p className="text-xs font-bold tracking-[0.22em] uppercase text-brand-blue">Free Estimate</p>
                <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-[1.05] text-white">
                  Ready for a<br />Cleaner Home?
                </h2>
                <p className="mt-5 text-white/65 text-[15px] leading-relaxed">
                  Fill out the form and we'll send a transparent, itemized quote within 24 hours. No hidden fees, no pressure.
                </p>
              </div>
            </MotionFadeIn>

            {/* Right — form card */}
            <MotionFadeIn delay={0.1}>
              <div className="rounded-2xl bg-white/95 backdrop-blur-md p-6 sm:p-8 shadow-elevated">
                <h3 className="font-display text-2xl font-bold text-brand-navy leading-tight">
                  Get Your Estimate
                </h3>
                <form onSubmit={handleSubmit} className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field placeholder="Name" value={name} onChange={setName} required />
                  <Field placeholder="Phone" type="tel" value={phone} onChange={setPhone} required />
                  <Select
                    options={["Window Cleaning", "House Soft-Wash", "Pressure Washing", "Gutter Cleaning", "Roof Washing", "Deck & Fence Cleaning", "Multiple Services"]}
                    value={service}
                    onChange={setService}
                  />
                  <Select
                    options={["1 Story", "2 Stories", "3+ Stories"]}
                    value={stories}
                    onChange={setStories}
                  />
                  <Field placeholder="Email" type="email" value={email} onChange={setEmail} required />
                  <Field placeholder="Zip Code" value={zip} onChange={setZip} />
                  <div className="mt-2 sm:col-span-2">
                    <button
                      type="submit"
                      className="w-full rounded-full bg-brand-navy text-white font-bold py-3.5 shadow-soft hover:bg-brand-blue transition-colors cursor-pointer"
                    >
                      Submit Request
                    </button>
                  </div>
                </form>
              </div>
            </MotionFadeIn>
          </div>
        </div>
      </div>

      {/* Stats counter strip */}
      <div className="hidden bg-brand-navy px-6 py-6 text-center text-sm text-white sm:grid sm:grid-cols-3 sm:gap-4 sm:px-10 lg:px-14">
        {[
          { end: 100, suffix: "%", l: "Satisfaction", decimals: 0 },
          { end: 500, suffix: "+", l: "Happy Customers", decimals: 0 },
          { end: 4.9, suffix: "★", l: "Rating", decimals: 1 },
        ].map((s, i) => (
          <MotionFadeIn key={s.l} delay={i * 0.12} y={16}>
            <p className="font-display text-3xl sm:text-4xl font-bold text-white">
              <CountUp end={s.end} suffix={s.suffix} decimals={s.decimals} />
            </p>
            <p className="text-white/85 text-xs sm:text-sm mt-1 tracking-wide uppercase">{s.l}</p>
          </MotionFadeIn>
        ))}
      </div>
    </section>
  );
}

/* ============== 10. FAQ — Clean Accordion ============== */
function FAQ() {
  const items = [
    { q: "What is soft-washing?", a: "Soft-washing is a low-pressure cleaning method that uses specialized detergents to safely remove dirt, algae, mold, and mildew from exterior siding, roofs, and delicate surfaces without the risk of high-pressure water damage." },
    { q: "Are the detergents you use safe for landscaping and pets?", a: "Yes, our cleaning solutions are eco-safe and biodegradable. We thoroughly rinse all surrounding plant life before, during, and after the cleaning process to ensure no harm to your plants or pets." },
    { q: "How are your prices calculated?", a: "Our pricing is transparent and based on concrete metrics such as your home's square footage, number of stories, and the specific exterior services selected. We offer free, itemized estimates beforehand." },
    { q: "Do I need to be home for the service?", a: "No, you do not need to be home. As long as we have access to a working outdoor water supply, all gates are unlocked, and pets are indoors, our team can complete the exterior cleaning and send you before-and-after photos." },
    { q: "Do you clean window screens and sills?", a: "Yes, our comprehensive window cleaning package includes washing the screens and brushing down sills/tracks so your entire window unit is fresh and clean." },
    { q: "Are you licensed and insured?", a: "Yes, we are fully licensed and hold comprehensive general liability and workers' compensation insurance to protect your property and our technicians." },
  ];
  const left = items.slice(0, 3);
  const right = items.slice(3);

  return (
    <section className="bg-[var(--section-warm)]">
      <div className="container-x mx-auto max-w-screen-2xl py-14 sm:py-24">
        <MotionFadeIn>
          <p className="text-center text-xs font-bold tracking-[0.22em] uppercase text-brand-blue">
            FAQ
          </p>
          <h2 className="mt-3 text-center font-display text-3xl font-bold text-brand-navy sm:text-5xl lg:text-6xl">
            Frequently Asked Questions
          </h2>
        </MotionFadeIn>

        <div className="mt-12 grid md:grid-cols-2 gap-4 md:gap-x-5 md:gap-y-4">
          {[left, right].map((col, ci) => (
            <Accordion key={ci} type="single" collapsible className="space-y-4 md:space-y-5">
              {col.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`f-${ci}-${i}`}
                  className="rounded-xl data-[state=open]:rounded-2xl bg-white ring-1 ring-brand-navy/10 px-3 sm:px-4 border-0 transition-all"
                >
                  <AccordionTrigger
                    className="text-left font-semibold text-brand-navy hover:no-underline py-5 pl-3 pr-2 text-[15px] sm:text-base gap-4 [&>svg:last-child]:hidden [&[data-state=open]_.faq-icon]:rotate-180"
                  >
                    <span className="flex-1">{f.q}</span>
                    <span
                      aria-hidden
                      className="faq-icon shrink-0 inline-flex size-9 items-center justify-center rounded-lg bg-brand-blue/10 text-brand-blue transition-transform duration-300"
                    >
                      <ChevronDown className="size-4" strokeWidth={2.5} />
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-brand-navy/70 pb-5 px-3 text-sm leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============== 11. BLOG TEASER — Editorial Cards ============== */
function BlogTeaser() {
  const posts = [
    { img: blog1, tag: "Windows", title: "How to Keep Your Windows Streak-Free Between Cleans" },
    { img: blog2, tag: "Soft Washing", title: "Soft Washing vs. Pressure Washing: Which is Right?" },
    { img: svcGutter, tag: "Maintenance", title: "Why Gutter Cleaning Prevents Costly Water Damage" },
  ];

  return (
    <section className="container-x mx-auto max-w-screen-2xl py-18 md:py-24">
      <MotionFadeIn>
        <p className="text-xs font-bold tracking-[0.28em] uppercase text-brand-blue">From our blog</p>
        <h2 className="mt-4 font-display text-4xl sm:text-5xl font-bold leading-[1.05] text-brand-navy">
          Cleaning Tips From the Pros
        </h2>
      </MotionFadeIn>

      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {posts.map((p, i) => (
          <MotionFadeIn key={p.title} delay={i * 0.08}>
            <Link to="/cleaning-tips" className="group block">
              <div className="overflow-hidden rounded-2xl aspect-[16/9]">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                  width={800}
                  height={640}
                />
              </div>
              <p className="mt-6 text-xs font-bold tracking-[0.22em] uppercase text-brand-blue">{p.tag}</p>
              <h3 className="mt-3 font-display text-2xl lg:text-[26px] font-bold text-brand-navy leading-[1.2] group-hover:text-brand-blue transition-colors">
                {p.title}
              </h3>
              <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                Read more <ArrowRight className="size-3.5" />
              </span>
            </Link>
          </MotionFadeIn>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <Link
          to="/cleaning-tips"
          className="inline-flex items-center justify-center rounded-full bg-white text-brand-blue px-9 py-3.5 text-sm font-bold ring-1 ring-brand-blue/30 hover:bg-brand-blue/5 transition-colors"
        >
          More Tips <ArrowRight className="size-4 ml-2" />
        </Link>
      </div>
    </section>
  );
}

/* ============== 12. SERVICE AREAS ============== */
function ServiceAreas() {
  return (
    <section className="bg-brand-navy text-white overflow-hidden">
      <div className="container-x mx-auto max-w-screen-2xl py-18 md:py-24">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-center">
          <MotionFadeIn>
            <p className="text-xs font-bold tracking-[0.22em] uppercase text-brand-blue">Where We Work</p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl font-bold leading-[1.05] text-white">
              Proudly Serving<br />West Michigan
            </h2>
            <p className="mt-5 text-[15px] text-white/60 max-w-md leading-relaxed">
              From Grand Rapids to Holland and everywhere in between — our team brings professional exterior cleaning to your door.
            </p>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-blue text-white px-7 py-3.5 text-sm font-bold shadow-accent hover:opacity-90 transition"
            >
              Check Availability <ArrowRight className="size-4" />
            </Link>
          </MotionFadeIn>

          <MotionFadeIn delay={0.1}>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {AREAS.map((area, i) => (
                <div
                  key={area}
                  className="group relative rounded-xl bg-white/[0.06] border border-white/8 px-4 py-4 text-center hover:bg-white/10 transition-colors"
                >
                  <span className="block text-[10px] font-bold text-white/25 mb-1 font-display">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-sm font-semibold text-white/90 leading-tight">{area}</p>
                </div>
              ))}
            </div>
          </MotionFadeIn>
        </div>
      </div>
    </section>
  );
}

/* ============== 13. CONTACT PANEL ============== */
function ContactPanel() {
  const [active, setActive] = useState(0);
  const CITIES = [
    { name: "Grand Rapids", address: "Grand Rapids, MI", map: "https://www.google.com/maps?q=Grand+Rapids,MI&z=12&output=embed" },
    { name: "Holland", address: "Holland, MI", map: "https://www.google.com/maps?q=Holland,MI&z=12&output=embed" },
    { name: "Jenison", address: "Jenison, MI", map: "https://www.google.com/maps?q=Jenison,MI&z=12&output=embed" },
  ];
  const city = CITIES[active];

  return (
    <section className="container-x mx-auto max-w-screen-2xl py-14">
      <MotionFadeIn>
        <div className="relative overflow-hidden rounded-2xl bg-cream ring-1 ring-brand-navy/5">
          <div className="grid lg:grid-cols-2 gap-0 items-stretch">
            <div className="space-y-5 px-6 sm:px-8 lg:px-10 py-10 lg:py-12">
              <p className="text-xs font-bold tracking-[0.22em] uppercase text-brand-blue">Contact</p>
              <h2 className="font-display text-4xl sm:text-5xl font-bold leading-[1.05] text-brand-navy">
                Our Experts are <br /> Available 24/7
              </h2>

              <div className="flex flex-wrap gap-2">
                {CITIES.map((c, i) => (
                  <button
                    key={c.name}
                    onClick={() => setActive(i)}
                    className={`rounded-full px-5 py-2.5 text-xs font-bold transition ${
                      i === active
                        ? "bg-brand-blue text-white"
                        : "bg-white text-brand-navy ring-1 ring-brand-navy/10 hover:ring-brand-blue/30"
                    }`}
                  >
                    {c.name}
                  </button>
                ))}
              </div>

              <div className="space-y-4 text-[15px]">
                <a href={BRAND.phoneHref} className="flex items-center gap-3 group">
                  <SimpleIcon Icon={Phone} />
                  <span className="font-semibold text-brand-navy group-hover:text-brand-blue transition-colors">{BRAND.phone}</span>
                </a>
                <a href={`mailto:${BRAND.email}`} className="flex items-center gap-3 group">
                  <SimpleIcon Icon={Mail} />
                  <span className="text-brand-navy group-hover:text-brand-blue transition-colors">{BRAND.email}</span>
                </a>
                <div className="flex items-center gap-3">
                  <SimpleIcon Icon={MapPin} />
                  <span className="text-brand-navy/80">{city.address}</span>
                </div>
              </div>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-brand-navy text-white px-8 py-3.5 text-sm font-bold shadow-soft hover:bg-brand-blue transition-colors"
              >
                Contact Us <ArrowRight className="size-4" />
              </Link>
            </div>

            <div className="relative overflow-hidden bg-white lg:min-h-full">
              <div className="absolute top-4 left-4 z-10 rounded-xl bg-white shadow-elevated px-4 py-3 max-w-[260px]">
                <p className="text-sm font-bold text-brand-navy">{city.name}</p>
                <p className="text-xs text-brand-navy/65 mt-0.5">{city.address}</p>
              </div>
              <iframe
                key={city.name}
                title={`Map of ${city.name}`}
                src={city.map}
                className="w-full h-full min-h-[26rem] block"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </MotionFadeIn>
    </section>
  );
}

// suppress unused warnings for any stray helpers
void motion;
void Building2;
void Truck;
