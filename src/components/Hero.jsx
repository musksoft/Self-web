
import { ArrowUpRight, Code2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="hero">

      <nav className="navbar">
        <a href="#" className="logo">Muskan Shaikh.</a>

        <div className="nav-links">
          <a href="#about">ABOUT</a>
          <a href="#work">PROJECTS</a>
          <a href="#contact">CONTACT</a>
        </div>

        <span className="availability">
          <span className="status-dot" />
          AVAILABLE FOR OPPORTUNITIES
        </span>
      </nav>

      <div className="hero-content">

        <div className="left-content">
          <span className="eyebrow">A DIGITAL INTRODUCTION — 2026</span>

          <h1>
            building
            <br />
            the <i>future</i>
            <br />
            one line
            <br />
            at a time.
          </h1>

          <p className="intro">
            SOFTWARE ENGINEER / CREATIVE THINKER
            <br />
            I TURN IDEAS INTO MEANINGFUL
            <br />
            DIGITAL EXPERIENCES.
          </p>

          <div className="circle-note">
            <Code2 size={19} />
            <span>
              curiosity
              <br />
              meets
              <br />
              creativity
            </span>
          </div>
        </div>

        <div className="arch-area">
          <div className="arch-backdrop" />

          <div className="arch">
            <div className="arch-inner">
              <div className="developer-symbol">{"</>"}</div>
              <span className="arch-caption">
                DESIGNING TOMORROW
              </span>
            </div>
          </div>

          <div className="arch-caption-bottom">
            SOFTWARE ENGINEER · CREATOR · PROBLEM SOLVER
          </div>
        </div>

        <aside className="right-content">
          <div className="quote-card">
            <span className="quote-mark">“</span>
            <p>
              GREAT SOFTWARE
              <br />
              IS NOT JUST
              <br />
              BUILT.
              <br />
              IT IS
              <br />
              <strong>THOUGHTFULLY CREATED.</strong>
            </p>
          </div>

          <div className="mini-card">
            <div className="mini-image">
              <Code2 size={36} />
            </div>
            <span>MY DIGITAL UNIVERSE</span>
            <p>Ideas become experiences.</p>
          </div>
        </aside>

      </div>

      <div className="bottom-content">
        <div className="principles">
          <span>✧ BUILD WITH PURPOSE</span>
          <span>✧ THINK BEYOND LIMITS</span>
          <span>✧ KEEP EXPLORING</span>
        </div>

        <div className="motto">
          <h2>not just code.</h2>
          <p>but a little bit of imagination.</p>
        </div>

        <div className="socials">
          <a href="https://github.com" aria-label="GitHub">
          </a>
          <a href="https://linkedin.com" aria-label="LinkedIn">
          </a>
          <a href="#contact" aria-label="Contact">
            <ArrowUpRight />
          </a>
        </div>
      </div>

      <div className="floating-label">
        <span>PORTFOLIO — 01</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

    </section>
  );
}
