import CallNowButton from "./CallNowButton";
import "./floatingCall.css";

export default function FloatingCall() {
  return (
    <>
      <CallNowButton
        className="floating-call"
        variant="navy"
        size="small"
        iconSize={17}
        iconVariant="cyan"
        showNumber
        stacked
        pulse
      />
      <CallNowButton
        className="mobile-call"
        variant="navy"
        iconSize={20}
        iconVariant="light"
        showNumber
        pulse
      />
    </>
  );
}
