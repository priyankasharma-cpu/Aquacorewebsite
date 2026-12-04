import CallNowButton from "./CallNowButton";
import "./contact.css";

export default function Contact() {
  return (
    <section className="section section-soft" id="contact">
      <div className="site-container" style={{ maxWidth: 900 }}>
        <div
          className="contact-info reveal text-center"
          style={{ padding: "clamp(32px, 6vw, 64px)" }}
        >
          <div className="kicker" style={{ color: "#77e7ff" }}>
            Call AquaCore Services
          </div>
          <h2
            style={{
              color: "#fff",
              fontSize: "clamp(32px, 5vw, 48px)",
              margin: "12px 0",
            }}
          >
            Let's get your plumbing problem sorted.
          </h2>
          <p style={{ maxWidth: 620, margin: "0 auto 26px" }}>
            Speak directly with our team about plumbing repairs, drain cleaning,
            water heaters, leaks, pipes and fixture installation. Call now to
            discuss service availability.
          </p>
          <CallNowButton size="large" iconVariant="orange" showNumber pulse />
          <div className="mt-[28px] flex flex-wrap justify-center gap-[24px] text-[14px] text-[#d8eafa]">
            <span>✓ Residential & Commercial</span>
            <span>✓ Plumbing Service Inquiries</span>
            <span>✓ Speak With Our Team</span>
          </div>
        </div>
      </div>
    </section>
  );
}
