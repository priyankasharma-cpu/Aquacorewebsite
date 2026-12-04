import { PhoneIncoming } from "lucide-react";
import "./incomingCallIcon.css";

export default function IncomingCallIcon({
  size = 18,
  pulse = false,
  variant = "default",
}) {
  return (
    <span
      className={`incoming-call-icon incoming-call-icon--${variant}${pulse ? " incoming-call-icon--pulse" : ""}`}
      style={{ "--phone-icon-size": `${size}px` }}
      aria-hidden="true"
    >
      <PhoneIncoming size={size} strokeWidth={2.2} />
    </span>
  );
}
