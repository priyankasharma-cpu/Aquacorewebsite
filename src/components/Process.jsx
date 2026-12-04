import "./process.css";

export default function Process() {
  return (
    <section className="section process" id="process">
      <div className="site-container">
        <div className="section-head reveal">
          <div className="kicker">A simple process</div>
          <h2>Three steps to get started</h2>
          <p>
            Share a few details so the right service conversation can begin.
          </p>
        </div>
        <div className="steps grid gap-[26px] relative">
          <div className="step reveal">
            <div className="step-num">01</div>
            <h3>Tell Us What's Happening</h3>
            <p>Choose a service and describe the plumbing issue or project.</p>
          </div>
          <div className="step reveal delay-1">
            <div className="step-num">02</div>
            <h3>Discuss Your Options</h3>
            <p>
              Provide your ZIP code and preferred contact details for follow-up.
            </p>
          </div>
          <div className="step reveal delay-2">
            <div className="step-num">03</div>
            <h3>Plan the Next Step</h3>
            <p>
              Confirm service availability, timing and any estimate before
              proceeding.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
