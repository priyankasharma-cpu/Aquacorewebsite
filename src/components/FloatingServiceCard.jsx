import { ChevronRight } from "lucide-react";
import "./floatingServiceCard.css";

export default function FloatingServiceCard({
  icon: Icon,
  title,
  detail,
  position,
}) {
  return (
    <li className={`hero-card hero-card--${position}`}>
      <span className="hero-card-icon">
        <Icon size={19} aria-hidden="true" />
      </span>
      <span>
        <strong>{title}</strong>
        {detail && <small>{detail}</small>}
      </span>
      {!detail && (
        <ChevronRight
          className="hero-card-chevron"
          size={16}
          aria-hidden="true"
        />
      )}
    </li>
  );
}
