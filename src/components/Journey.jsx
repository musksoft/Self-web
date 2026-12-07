
import {
  Code2,
  BrainCircuit,
  Layers3,
  BriefcaseBusiness,
  ArrowUpRight,
  Sparkles
} from "lucide-react";

import "./Journey.css";

const milestones = [
  {
    number: "01",
    period: "2022",
    title: "The foundations of programming.",
    description: [
      "My journey began with learning computational thinking and understanding the fundamentals of software development.",
      "I explored C, C++ and Java while strengthening my programming logic, problem-solving and DSA skills.",
      "This stage built the foundation for approaching complex problems with structure and logical thinking."
    ],
    technologies: ["C", "C++", "Java", "DSA"],
    icon: Code2,
    category: "THE BEGINNING"
  },
  {
    number: "02",
    period: "EARLY 2023",
    title: "From code to intelligent systems.",
    description: [
      "My curiosity expanded beyond traditional programming as generative AI introduced new possibilities in technology.",
      "I explored Python, data analysis, exploratory data analysis (EDA) and feature engineering.",
      "This strengthened my understanding of data preparation and the foundations of AI and machine learning."
    ],
    technologies: [
      "Python",
      "AI / ML",
      "EDA",
      "Feature Engineering"
    ],
    icon: BrainCircuit,
    category: "EXPLORATION"
  },
  {
    number: "03",
    period: "2024–25",
    title: "Turning ideas into real products.",
    description: [
      "My focus shifted towards combining technologies to build complete digital experiences.",
      "I built and deployed five websites and developed three applications across web and mobile platforms.",
      "Each project strengthened my understanding of interface design, application architecture and backend integration."
    ],
    technologies: [
      "React",
      "Tailwind CSS",
      "Kotlin",
      "Firebase",
      "Appwrite"
    ],
    icon: Layers3,
    category: "BUILDING"
  },
  {
    number: "04",
    period: "2025–26",
    title: "Professional experience. Engineering beyond projects.",
    description: [
      "Moving beyond personal projects into professional software development and real-world engineering workflows.",
      "Working with full-stack technologies, AI automation, databases, deployment workflows and server configuration."
    ],
    technologies: [
      "Full-Stack Engineering",
      "AI Automation",
      "DevOps",
      "Server Management",
      "Professional Development"
    ],
    icon: BriefcaseBusiness,
    category: "PROFESSIONAL GROWTH",
    featured: true,
    position: "JUNIOR SOFTWARE ENGINEER",
    workplace: "INVESTMENT COMPANY"
  }
];

function JourneyCard({ item }) {
  const Icon = item.icon;

  return (
    <article
      className={`journey-card ${item.featured ? "featured" : ""}`}
    >
      <div className="journey-card-top">
        <span className="journey-category">
          {item.category}
        </span>

        <span className="journey-icon">
          <Icon size={21} strokeWidth={1.4} />
        </span>
      </div>

      <span className="journey-period">
        {item.period}
      </span>

      <h3>{item.title}</h3>

      {item.description.map((paragraph, index) => (
        <p key={index} className="journey-description">
          {paragraph}
        </p>
      ))}

      {item.position && (
        <div className="journey-position">
          <span className="position-dot" />
          <div>
            <strong>{item.position}</strong>
            <span>{item.workplace}</span>
          </div>
        </div>
      )}

      <div className="journey-tech">
        {item.technologies.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </article>
  );
}

export default function Journey() {
  return (
    <section className="journey-section" id="journey">

      <div className="journey-topline">
        <span>03 — MY JOURNEY</span>
        <span>GROWTH THROUGH EXPERIENCE</span>
      </div>

      <header className="journey-header">
        <div>
          <span className="journey-eyebrow">
            EVERY STEP SHAPES THE ENGINEER
          </span>

          <h2>
            Built through
            <br />
            <i>experience.</i>
          </h2>
        </div>

        <div className="journey-intro">
          <Sparkles size={19} strokeWidth={1.3} />

          <p>
            Every year introduced a new challenge, a new
            technology and a new perspective. Here's how
            the journey unfolded.
          </p>
        </div>
      </header>

      <div className="journey-timeline">
        <div className="timeline-line" />

        {milestones.map((item) => (
          <div
            className={`timeline-item ${
              item.number % 2 === 0 ? "right" : "left"
            }`}
            key={item.number}
          >
            <div className="timeline-marker">
              <span>{item.number}</span>
            </div>

            <div className="timeline-content">
              <JourneyCard item={item} />
            </div>

            <div className="timeline-empty">
              <span className="timeline-year">
                {item.period}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="journey-ending">
        <div className="ending-line" />

        <p>
          STILL LEARNING. STILL BUILDING.
        </p>

        <h3>
          The journey is
          <i> far from over.</i>
        </h3>

        <span>
          AND THE NEXT CHAPTER IS ALREADY IN MOTION.
        </span>
      </div>

      <div className="journey-footer">
        <span>EVERY EXPERIENCE ADDS A NEW LAYER.</span>
        <a href="#projects">
          EXPLORE MY WORK
          <ArrowUpRight size={14} />
        </a>
      </div>

    </section>
  );
}
