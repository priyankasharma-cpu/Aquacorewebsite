import CallNowButton from "./CallNowButton";
import "./quoteBanner.css";

export default function QuoteBanner() {
  return (
    <aside className="quote-panel" aria-labelledby="services-call-title">
      <div>
        <h3 id="services-call-title">Need Help With a Plumbing Issue?</h3>
        <p>
          Speak with us to discuss your plumbing needs and explore available
          service options.
        </p>
      </div>
      <CallNowButton size="large" iconVariant="orange" showNumber pulse />
    </aside>
  );
}
