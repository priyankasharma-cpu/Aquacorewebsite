import { Building2, CalendarClock, ShieldCheck, Zap } from "lucide-react";
import "./trustStrip.css";

const features = [
  { icon: Zap, title: "Fast Response", detail: "Call to discuss availability" },
  {
    icon: ShieldCheck,
    title: "Reliable Service",
    detail: "Clear service communication",
  },
  {
    icon: CalendarClock,
    title: "Flexible Scheduling",
    detail: "Ask about appointment options",
  },
  {
    icon: Building2,
    title: "Residential & Commercial",
    detail: "For homes and businesses",
  },
];

export default function TrustStrip() {
  return (
    <div className="trust-strip">
      <ul
        className="site-container trust-row reveal"
        aria-label="Service highlights"
      >
        {features.map(({ icon: Icon, title, detail }) => (
          <li className="trust-item" key={title}>
            <span className="trust-icon">
              <Icon size={22} aria-hidden="true" />
            </span>
            <span>
              <strong>{title}</strong>
              <small>{detail}</small>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
