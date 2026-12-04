import { LazyMotion, domAnimation, useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { services } from "../data/services";
import CallNowButton from "./CallNowButton";
import QuoteBanner from "./QuoteBanner";
import "./services.css";

const reveal = {
  hidden: { opacity: 0, y: 18 },
  shown: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: "easeOut" },
  }),
};
const viewport = { once: true, amount: 0.15 };

export default function Services() {
  const reducedMotion = useReducedMotion();
  const scrollReveal = {
    initial: reducedMotion ? false : "hidden",
    whileInView: "shown",
    viewport,
    variants: reveal,
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <section
        className="services-section"
        id="services"
        aria-labelledby="services-title"
      >
        <div className="site-container">
          <header className="services-heading">
            <m.div {...scrollReveal}>
              <p className="services-eyebrow">Our Plumbing Services</p>
              <h2 id="services-title">What We Can Help With</h2>
            </m.div>
            <m.p className="services-intro" {...scrollReveal} custom={0.1}>
              Explore practical plumbing solutions for your home or business,
              from everyday repairs to drain and water heater concerns.
            </m.p>
          </header>
          <div className="service-grid">
            {services.map(
              (
                { title, description, category, icon: Icon, image, alt },
                index,
              ) => (
                <m.div
                  className="service-reveal"
                  key={title}
                  {...scrollReveal}
                  custom={reducedMotion ? 0 : (index % 3) * 0.08}
                >
                  <article className="service-card">
                    <div className="service-media">
                      <img
                        src={image}
                        srcSet={`${image} 640w, ${image.replace(".webp", "-1280.webp")} 1280w`}
                        sizes="(max-width: 600px) calc(100vw - 50px), (max-width: 950px) calc((100vw - 101px) / 2), (max-width: 1200px) calc((100vw - 148px) / 3), 351px"
                        alt={alt}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="service-category">{category}</span>
                    </div>
                    <div className="service-content">
                      <span className="service-icon" aria-hidden="true">
                        <Icon size={23} />
                      </span>
                      <h3>{title}</h3>
                      <p>{description}</p>
                      <div className="service-action">
                        <CallNowButton
                          variant="outline"
                          size="small"
                          iconSize={17}
                          showNumber
                          arrow
                        />
                      </div>
                    </div>
                  </article>
                </m.div>
              ),
            )}
          </div>
          <QuoteBanner />
        </div>
      </section>
    </LazyMotion>
  );
}
