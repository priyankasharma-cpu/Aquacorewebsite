
import {
  ArrowRight,
  ArrowUp,
  ChevronRight,
  Droplets,
  MapPin,
  ShieldCheck,
  Wrench,
} from "lucide-react";

import { phoneHref, phoneDisplay } from "../data/contact";
import CallNowButton from "./CallNowButton";
import "./footer.css";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Services", href: "#services" },
  { label: "Why AquaCore", href: "#why-us" },
  { label: "How It Works", href: "#process" },
];

const serviceLinks = [
  { label: "Plumbing Repairs", href: "#services" },
  { label: "Drain Solutions", href: "#services" },
  { label: "Water Heaters", href: "#services" },
  { label: "Home & Business Plumbing", href: "#services" },
];

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      {/* Decorative background */}
      <div className="footer-glow footer-glow-one" />
      <div className="footer-glow footer-glow-two" />

      <div className="site-container footer-container">

        {/* TOP CTA BANNER */}
        <div className="footer-cta">
          <div className="footer-cta-decoration">
            <Droplets size={115} strokeWidth={1} />
          </div>

          <div className="footer-cta-content">
            <span className="footer-eyebrow">
              <span className="footer-status-dot" />
              WE'RE HERE TO HELP
            </span>

            <h2>
              Plumbing Concerns?
              <span> Let's Talk Solutions.</span>
            </h2>

            <p>
              Have a plumbing or drain issue? Give us a call
              to discuss your needs and explore available options.
            </p>
          </div>

          <div className="footer-cta-action">
            <CallNowButton
              variant="navy"
              iconVariant="cyan"
              showNumber
              pulse
              className="footer-primary-call"
            />

            <span className="footer-call-caption">
              <ShieldCheck size={15} />
              Direct phone support
            </span>
          </div>
        </div>

        {/* MAIN FOOTER */}
        <div className="footer-main">

          {/* BRAND COLUMN */}
          <div className="footer-brand">
            <a
              href="#home"
              className="footer-brand-link"
              aria-label="AquaCore Services - Back to home"
            >
              <img
                className="footer-logo"
                src="/images/logo.svg"
                alt="AquaCore Services"
                loading="lazy"
              />
            </a>

            <p className="footer-description">
              AquaCore Services helps homeowners and businesses
              explore practical plumbing and drain solutions
              with clear communication and direct phone support.
            </p>

            <div className="footer-brand-tag">
              <Droplets size={16} />
              Plumbing & Drain Solutions
            </div>
          </div>

          {/* QUICK LINKS */}
          <nav className="footer-column" aria-label="Footer navigation">
            <h3>Quick Links</h3>

            <ul>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>
                    <ChevronRight size={15} />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* SERVICES */}
          <nav className="footer-column" aria-label="Plumbing services">
            <h3>Our Services</h3>

            <ul>
              {serviceLinks.map((service) => (
                <li key={service.label}>
                  <a href={service.href}>
                    <ChevronRight size={15} />
                    {service.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* CONTACT */}
          <div className="footer-column footer-contact">
            <h3>Get In Touch</h3>

            <p>
              Need help with a plumbing concern?
              Our phone line is your next step.
            </p>

            <a href={phoneHref} className="footer-phone-link">
              <span className="footer-phone-icon">
                <Wrench size={19} />
              </span>

              <span>
                <small>Call AquaCore Services</small>
                <strong>{phoneDisplay}</strong>
              </span>

              <ArrowRight size={17} />
            </a>

            <div className="footer-contact-note">
              <MapPin size={15} />
              Serving USA customers
            </div>
          </div>
        </div>

        <section className="footer-disclaimer" aria-labelledby="footer-disclaimer-title">
          <h2 id="footer-disclaimer-title">Disclaimer:</h2>
          <p>
            AquaCore Services is a free service designed to assist homeowners in connecting with local plumbing and drain service providers. All plumbers, contractors, and service providers are independent, and AquaCore Services does not warrant or guarantee the quality, workmanship, or results of any services performed.
          </p>
          <p>
            It is the responsibility of the homeowner to verify that the hired plumbing contractor has the necessary licenses, insurance, and qualifications required for the work being performed. All persons depicted in photos or videos are actors or models and are not actual plumbers or contractors listed on AquaCore Services.
          </p>
          <p>
            Same-day plumbing services and 24/7 emergency plumbing and drain services are subject to provider participation, service location, technician availability, and demand. Service availability is not guaranteed and may vary by market and appointment capacity.
          </p>
        </section>

        {/* BOTTOM FOOTER */}
        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} AquaCore Services.
            All rights reserved.
          </p>

          <span className="footer-bottom-center">
            Plumbing & Drain Solutions
          </span>

          <a href="#home" className="footer-back-top">
            Back to Top
            <span>
              <ArrowUp size={16} />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
