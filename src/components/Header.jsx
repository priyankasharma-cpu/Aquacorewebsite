import { useState } from "react";
import { phoneHref } from "../data/contact";
import CallNowButton from "./CallNowButton";
import "./header.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="header">
      <div className="site-container nav">
        <a className="brand" href="#home">
          <img src="/images/logo.svg" alt="AquaCore Services" />
        </a>
        <nav
          className={menuOpen ? "navlinks open" : "navlinks"}
          id="navlinks"
          onClick={(event) => {
            if (event.target.closest("a")) setMenuOpen(false);
          }}
        >
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#why-us">Why AquaCore</a>
          <a href="#process">How It Works</a>
          <a href={phoneHref}>Contact</a>
        </nav>
        <div className="nav-actions">
          <CallNowButton
            className="header-call"
            variant="navy"
            size="large"
            iconSize={18}
            iconVariant="cyan"
            showNumber
            pulse
          />
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-controls="navlinks"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "×" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}
