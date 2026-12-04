import { ArrowUpRight } from "lucide-react";
import { phoneDisplay, phoneHref } from "../data/contact";
import IncomingCallIcon from "./IncomingCallIcon";
import "./callNowButton.css";

export default function CallNowButton({
  variant = "primary",
  size = "medium",
  showNumber = false,
  stacked = false,
  pulse = false,
  iconSize = size === "small" ? 17 : 19,
  iconVariant = "default",
  arrow = false,
  className = "",
}) {
  return (
    <a
      className={`call-now call-now--${variant} call-now--${size} ${className}`.trim()}
      href={phoneHref}
      aria-label={`Call Now — ${phoneDisplay}`}
    >
      <IncomingCallIcon size={iconSize} pulse={pulse} variant={iconVariant} />
      <span
        className={
          stacked ? "call-now-label call-now-label--stacked" : "call-now-label"
        }
      >
        Call Now
        {showNumber && (
          <span className="call-now-number">
            {stacked ? "" : " · "}
            {phoneDisplay}
          </span>
        )}
      </span>
      {arrow && (
        <ArrowUpRight className="call-now-arrow" size={17} aria-hidden="true" />
      )}
    </a>
  );
}
