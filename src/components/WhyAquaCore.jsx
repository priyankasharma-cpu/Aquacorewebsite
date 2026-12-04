import CallNowButton from "./CallNowButton";
import "./whyAquaCore.css";

export default function WhyAquaCore() {
  return (
    <section className="section" id="why-us">
      <div className="site-container split">
        <div className="split-visual reveal relative">
          <img
            src="/images/hero.png"
            srcSet="/images/hero.png 720w, /images/hero.png 1440w"
            sizes="(max-width: 600px) calc(100vw - 30px), (max-width: 900px) 600px, 495px"
            loading="lazy"
            decoding="async"
            alt="AquaCore plumbing professional"
          />
        </div>
        <div className="reveal delay-1">
          <div className="kicker">The AquaCore approach</div>
          <h2>
            A straightforward experience, from first contact to next steps.
          </h2>
          <p className="text-[var(--muted)]">
            Plumbing problems can disrupt your day. Our goal is to make it
            easier to explain the issue, understand the available options and
            request the right service for your property.
          </p>
          <div className="check-list grid gap-[20px] mt-[28px]">
            <div className="check-item flex gap-[12px]">
              <span className="bubble">✓</span>
              <span>
                <b>Clear communication</b>
                <small>
                  Know what information is needed and what comes next.
                </small>
              </span>
            </div>
            <div className="check-item flex gap-[12px]">
              <span className="bubble">⌂</span>
              <span>
                <b>Home & business</b>
                <small>
                  Inquiries for residential and commercial properties.
                </small>
              </span>
            </div>
            <div className="check-item flex gap-[12px]">
              <span className="bubble">◇</span>
              <span>
                <b>Practical options</b>
                <small>Discuss the issue before deciding on a service.</small>
              </span>
            </div>
            <div className="check-item flex gap-[12px]">
              <span className="bubble">↗</span>
              <span>
                <b>Direct phone assistance</b>
                <small>Call our team to discuss your plumbing concern.</small>
              </span>
            </div>
          </div>
          <CallNowButton
            className="mt-[28px]"
            variant="outline"
            showNumber
            arrow
          />
        </div>
      </div>
    </section>
  );
}
