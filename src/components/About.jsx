
import { ArrowUpRight, Lightbulb, Layers3, Compass } from "lucide-react";
import "./About.css";

const qualities = [
  {
    icon: Lightbulb,
    number: "01",
    title: "Curiosity",
    description: "Always exploring new possibilities."
  },
  {
    icon: Layers3,
    number: "02",
    title: "Versatility",
    description: "Learning across different areas of technology."
  },
  {
    icon: Compass,
    number: "03",
    title: "Growth",
    description: "Improving with every experience."
  }
];

export default function About() {
  return (
    <section className="about-section" id="about">

      <div className="about-topline">
        <span>02 — ABOUT ME</span>
        <span>THE PERSON BEHIND THE CODE</span>
      </div>

      <div className="about-layout">

        <div className="about-heading">
          <span className="about-eyebrow">
            A LITTLE INTRODUCTION
          </span>

          <h2>
            beyond
            <br />
            the <i>code.</i>
          </h2>

          <div className="about-decoration">
            <span>✳</span>
            <p>Curiosity is where everything begins.</p>
          </div>
        </div>

        <div className="about-copy">
          <span className="about-number">01 / WHO I AM</span>

          <p className="about-lead">
            I'm a developer who believes that great technology
            begins with a willingness to explore, experiment
            and continuously improve.
          </p>

          <div className="about-divider" />

          <p className="about-secondary">
            As an entry-level full-stack developer, I'm
            exploring different areas of technology and
            building my understanding through continuous
            learning and hands-on experimentation.
          </p>

          <a href="#journey" className="text-link">
            DISCOVER MY JOURNEY
            <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="about-visual">
          <div className="about-orbit orbit-a" />
          <div className="about-orbit orbit-b" />

          <div className="about-glass-object">
            <div className="glass-sphere">
              <div className="sphere-inner">
                <span>{"</>"}</span>
              </div>
            </div>
            <span className="sphere-star star-a">✧</span>
            <span className="sphere-star star-b">✦</span>
          </div>

          <div className="visual-caption">
            <span>FIG. 01</span>
            <span>ALWAYS IN PROGRESS</span>
          </div>
        </div>

      </div>

      <div className="about-bottom">
        <div className="qualities-heading">
          <span>MY APPROACH</span>
          <p>Three things that guide the way I grow.</p>
        </div>

        <div className="qualities-grid">
          {qualities.map((item) => {
            const Icon = item.icon;

            return (
              <div className="quality-card" key={item.number}>
                <div className="quality-top">
                  <span>{item.number}</span>
                  <Icon size={21} strokeWidth={1.3} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="about-footer">
        <span>STAY CURIOUS. KEEP BUILDING.</span>
        <span>SCROLL TO EXPLORE ↓</span>
      </div>

    </section>
  );
}
