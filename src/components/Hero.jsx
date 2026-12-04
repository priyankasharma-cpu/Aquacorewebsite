import {
  ArrowRight,
  Check,
  Droplet,
  Heater,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import {
  LazyMotion,
  domAnimation,
  useReducedMotion,
  useSpring,
} from "motion/react";
import * as m from "motion/react-m";
import FloatingServiceCard from "./FloatingServiceCard";
import WaterParticles from "./WaterParticles";
import CallNowButton from "./CallNowButton";
import "./hero.css";

const entrance = {
  hidden: { opacity: 0, y: 18 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.52, ease: "easeOut" } },
};
const headline = { shown: { transition: { staggerChildren: 0.09 } } };
const highlights = [
  "Clear Communication",
  "Home & Business",
  "Direct Phone Support",
];
const cards = [
  { icon: Wrench, title: "Plumbing Repairs", position: "repair" },
  { icon: Droplet, title: "Drain Solutions", position: "drain" },
  { icon: Heater, title: "Water Heaters", position: "heater" },
  {
    icon: ShieldCheck,
    title: "Plumbing Solutions",
    detail: "For Home & Business Needs",
    position: "business",
  },
];

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const tiltX = useSpring(0, { stiffness: 130, damping: 23 });
  const tiltY = useSpring(0, { stiffness: 130, damping: 23 });

  function tiltPhoto(event) {
    if (reducedMotion || event.pointerType !== "mouse") return;
    const { left, top, width, height } =
      event.currentTarget.getBoundingClientRect();
    tiltX.set(((event.clientY - top) / height - 0.5) * -9);
    tiltY.set(((event.clientX - left) / width - 0.5) * 11);
  }

  function resetTilt() {
    tiltX.set(0);
    tiltY.set(0);
  }

  return (
    <LazyMotion features={domAnimation} strict>
      <section className="hero" id="home" aria-labelledby="hero-title">
        <WaterParticles />
        <svg
          className="hero-wave"
          viewBox="0 0 1440 150"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hero-wave-glow" x2="0" y2="1">
              <stop stopColor="#26d9f4" stopOpacity=".65" />
              <stop offset="1" stopColor="#b8eaff" stopOpacity=".3" />
            </linearGradient>
            <linearGradient id="hero-wave-foam" x2="0" y2="1">
              <stop stopColor="#9bdef9" />
              <stop offset="1" stopColor="#edfaff" />
            </linearGradient>
          </defs>
          <path
            d="M0 30C180 39 222 135 420 116S695 96 801 107s242 28 350-8 194-71 289-67V150H0Z"
            fill="url(#hero-wave-glow)"
          />
          <path
            d="M0 139C177 104 259 74 415 97s257 47 432 14 233-13 347 10 189-29 246-55v84H0Z"
            fill="url(#hero-wave-foam)"
          />
          <path
            d="M0 149C209 112 301 106 446 113s223 37 411 15 211-18 342 1 194-23 241-41v62H0Z"
            fill="#eefaff"
            opacity=".58"
          />
        </svg>
        <div className="site-container hero-grid">
          <m.div
            className="hero-content"
            initial={reducedMotion ? false : "hidden"}
            animate="shown"
            variants={headline}
          >
            <m.div className="hero-brand" variants={entrance}>
              <Droplet size={19} fill="currentColor" aria-hidden="true" />
              <span>
                <strong>AquaCore</strong> Services
              </span>
            </m.div>
            <m.p className="hero-eyebrow" variants={entrance}>
              Plumbing &amp; Drain Solutions
            </m.p>
            <m.h1 id="hero-title" className="hero-title" variants={headline}>
              <span className="hero-title-line">
                <m.span variants={entrance}>Plumbing</m.span>{" "}
                <m.span variants={entrance}>Help.</m.span>
              </span>{" "}
              <span className="hero-title-line">
                <m.span variants={entrance}>Made</m.span>{" "}
                <m.span className="hero-highlight" variants={entrance}>
                  Simpler.
                </m.span>
              </span>
            </m.h1>
            <m.p className="hero-copy" variants={entrance}>
              From everyday plumbing repairs to drain and water-heater concerns,
              AquaCore Services helps you take the next step with clear
              communication and practical service options.
            </m.p>
            <m.ul className="hero-points" variants={entrance}>
              {highlights.map((label, index) => (
                <li key={label}>
                  <span
                    className="hero-check"
                    style={{ "--check-delay": `${0.45 + index * 0.14}s` }}
                  >
                    <Check size={13} strokeWidth={2.6} aria-hidden="true" />
                  </span>
                  {label}
                </li>
              ))}
            </m.ul>
            <m.div className="hero-actions" variants={entrance}>
              <CallNowButton
                className="hero-cta-call"
                iconSize={21}
                iconVariant="orange"
                size="large"
                showNumber
                pulse
                arrow
              />
              <m.a
                className="hero-cta hero-cta-services"
                href="#services"
                whileHover={reducedMotion ? undefined : { y: -3 }}
              >
                Explore Services{" "}
                <ArrowRight
                  className="hero-arrow"
                  size={18}
                  aria-hidden="true"
                />
              </m.a>
            </m.div>
          </m.div>

          <m.div
            className="hero-visual"
            initial={reducedMotion ? false : "hidden"}
            whileInView="shown"
            viewport={{ once: true, amount: 0.2 }}
            variants={entrance}
          >
            <WaterParticles ring />
            <div
              className="hero-photo-stage"
              onPointerMove={tiltPhoto}
              onPointerLeave={resetTilt}
            >
              <m.div
                className="hero-photo-frame"
                style={
                  reducedMotion ? undefined : { rotateX: tiltX, rotateY: tiltY }
                }
              >
                <img
                  className="hero-photo"
                  src="/images/hero.png"
                  srcSet="/images/hero.png 720w, /images/hero.png 1440w"
                  sizes="(max-width: 600px) 90vw, (max-width: 900px) 465px, 42vw"
                  alt="AquaCore plumbing technician at work"
                  fetchPriority="high"
                />
              </m.div>
            </div>
            <ul className="hero-cards" aria-label="Plumbing specialties">
              {cards.map((card) => (
                <FloatingServiceCard key={card.position} {...card} />
              ))}
            </ul>
          </m.div>
        </div>
      </section>
    </LazyMotion>
  );
}
