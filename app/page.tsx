
"use client";

import Reveal from "./components/Reveal";
import { motion } from "motion/react";
import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  ExternalLink,
  Globe,
  Terminal,
  User,
  Layers,
} from "lucide-react";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/subhapriyan-ux",
    icon: "github",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/subhapriyan-s",
    icon: "linkedin",
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/97QbZSL4Ed/",
    icon: "leetcode",
  },
];


const skills = [
  {
    category: "Programming Languages",
    items: [
      "Java",
      "C++",
      "JavaScript",
      "TypeScript",
    ],
    icon: Code2,
  },
  {
    category: "Web Development",
    items: [
      "HTML5",
      "CSS3",
      "React.js",
      "Next.js",
      "Tailwind CSS",
      "Responsive Web Design",
      "Full-Stack Web Development",
      "REST API Development",
      "Node.js",
    ],
    icon: Globe,
  },
  {
    category: "Computer Science Fundamentals",
    items: [
      "Object-Oriented Programming (OOP)",
      "Data Structures and Algorithms",
      "Problem Solving",
      "Searching and Sorting",
      "Graph Algorithms (BFS, Floyd–Warshall)",
      "LeetCode Problem Solving",
    ],
    icon: Cpu,
  },
  {
    category: "Database & Backend",
    items: [
      "Supabase",
      "PostgreSQL",
      "Authentication",
      "Backend API Integration",
      "Next.js API Routes",
    ],
    icon: Layers,
  },
  {
    category: "IoT & Embedded Systems",
    items: [
      "Arduino",
      "ESP32",
      "Sensor Interfacing",
      "GPS Module (NEO-6M)",
      "Ultrasonic Sensor (HC-SR04)",
      "MPU6050 Sensor",
      "Turbidity Sensor",
      "UART and I2C Communication",
      "Basic Electronics",
    ],
    icon: Cpu,
  },
  {
    category: "AI & Development Tools",
    items: [
      "AI Tools",
      "Prompt Engineering",
      "AI-Based Project Development",
      "Git & GitHub",
      "VS Code",
      "Arduino IDE",
      "Vercel",
      "Three.js",
      "shadcn/ui",
      "Motion",
      "Lucide React",
    ],
    icon: Terminal,
  },
  {
    category: "Professional Skills",
    items: [
      "Technical Documentation",
      "Project Development",
      "Debugging and Testing",
      "Presentation Skills",
      "Analytical Thinking",
      "Teamwork",
      "Continuous Learning",
    ],
    icon: Layers,
  },
];


const projects = [
  {
    number: "01",
    title: "Personal Portfolio Website",
    description:
      "Developed a responsive full-stack personal portfolio using Next.js, TypeScript and CSS. Features professional profile sections, project showcases and an interactive contact form integrated with a backend API and Resend email service.",
    tech: ["Next.js", "TypeScript", "CSS", "REST API", "Resend"],
    link: "https://github.com/subhapriyan-ux",
  },
  {
    number: "02",
    title: "KissanSeva AI",
    description:
      "An AI-powered agricultural assistance platform designed to provide farmers with smart farming guidance, crop-related information and solutions to agricultural challenges, supporting informed decisions and improved productivity.",
    tech: ["Artificial Intelligence", "Agriculture", "Python", "Web Development"],
    link: "https://github.com/subhapriyan-ux",
  },
  {
    number: "03",
    title: "Smart Water Quality Monitoring System",
    description:
      "Designed an IoT-based monitoring system that measures pH, turbidity and temperature to identify potential water contamination, detect unsafe conditions and support water safety through monitoring and alerts.",
    tech: ["IoT", "ESP32", "Sensors", "pH", "Turbidity"],
    link: "https://github.com/subhapriyan-ux",
  },
  {
    number: "04",
    title: "CyberDrishti AI",
    description:
      "An AI-powered cybercrime investigation and management platform concept featuring centralized case management, complaint tracking, digital evidence organization, planned AI-assisted analysis and structured investigation reports.",
    tech: ["AI", "Cybersecurity", "Digital Forensics", "Web Development"],
    link: "https://github.com/subhapriyan-ux",
  },
];


function SocialIcon({ type }: { type: string }) {
  if (type === "github") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="21"
        height="21"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.47-.28-5.07-1.24-5.07-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.6 5.23-5.08 5.51.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="21"
        height="21"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.34H4.96V9.02h2.97v9.32ZM6.45 7.75a1.72 1.72 0 1 1 0-3.44 1.72 1.72 0 0 1 0 3.44Zm12.59 10.59h-2.97v-4.53c0-1.08-.02-2.47-1.51-2.47-1.51 0-1.74 1.18-1.74 2.39v4.61H9.85V9.02h2.85v1.27h.04c.4-.75 1.37-1.54 2.82-1.54 3.01 0 3.57 1.98 3.57 4.56v5.03Z" />
      </svg>
    );
  }

  return <Code2 size={21} />;
}

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setStatus("");
    setLoading(true);

    console.log("CONTACT FORM SUBMITTED");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      console.log("API STATUS:", response.status);

      const result = await response.json();

      console.log("API RESPONSE:", result);

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to send your message."
        );
      }

      setStatus("success");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("CONTACT ERROR:", error);

      setStatus(
        error instanceof Error
          ? error.message
          : "Unable to send your message."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo">
            SUBHA<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>

          <a href="#contact" className="nav-button">
            Let&apos;s Talk <ArrowUpRight size={16} />
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero section-padding" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <div className="availability">
              <span className="status-dot"></span>
              Available for opportunities
            </div>

            <p className="hero-small-title">HELLO, I&apos;M</p>

            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              SUBHAPRIYAN
              <br />
              <span>S.</span>
            </motion.h1>

            <h2>Aspiring Software Engineer</h2>

            <p className="hero-description">
              Building innovative solutions through code and technology.
              Passionate about software development, problem solving and
              exploring new technologies.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowRight size={18} />
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>

            <div className="hero-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  title={social.name}
                >
                  <SocialIcon type={social.icon} />
                </a>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="code-card">
              <div className="code-card-header">
                <div className="window-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span>developer.ts</span>
              </div>

              <div className="code-content">
                <p>
                  <span className="code-purple">const</span>{" "}
                  developer = {"{"}
                </p>
                <p className="code-indent">
                  name: <span className="code-green">&quot;Subhapriyan&quot;</span>,
                </p>
                <p className="code-indent">
                  role: <span className="code-green">&quot;Developer&quot;</span>,
                </p>
                <p className="code-indent">
                  passion: <span className="code-green">&quot;Technology&quot;</span>,
                </p>
                <p className="code-indent">
                  learning: <span className="code-orange">true</span>,
                </p>
                <p className="code-indent">
                  building: <span className="code-orange">true</span>
                </p>
                <p>{"}"}</p>
                <br />
                <p>
                  <span className="code-purple">function</span>{" "}
                  <span className="code-blue">createFuture</span>() {"{"}
                </p>
                <p className="code-indent">
                  <span className="code-purple">return</span> innovation;
                </p>
                <p>{"}"}</p>
              </div>

              <div className="code-card-footer">
                <span>
                  <span className="status-dot"></span> Ready to build
                </span>
                <span>UTF-8</span>
              </div>
            </div>

            <div className="floating-tag tag-one">
              <Code2 size={18} /> Clean Code
            </div>

            <div className="floating-tag tag-two">
              <Cpu size={18} /> Innovation
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE</span>
          <span className="scroll-line"></span>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <Reveal>
        <section className="about section-padding" id="about">
          <div className="section-heading">
            <span className="section-label">01 / ABOUT ME</span>
            <h2>
              Turning ideas into
              <br />
              <span>digital experiences.</span>
            </h2>
          </div>

          <div className="about-content">
            <div className="about-icon">
              <User size={48} />
            </div>

            <div className="about-text">
              <h3>Who I Am</h3>

              <p>
                I&apos;m Subhapriyan S, an aspiring software engineer with a
                strong interest in programming, technology and innovation.
                I enjoy learning new skills and building practical projects
                that solve real-world problems.
              </p>

              <p>
                My journey is driven by curiosity, continuous learning and
                the goal of becoming a skilled software developer. I believe
                every challenge is an opportunity to improve.
              </p>

              <div className="about-highlights">
                <div>
                  <Code2 size={22} />
                  <span>Problem Solver</span>
                </div>
                <div>
                  <Layers size={22} />
                  <span>Creative Thinker</span>
                </div>
                <div>
                  <Cpu size={22} />
                  <span>Tech Enthusiast</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* SKILLS SECTION */}
      <Reveal>
        <section className="skills section-padding" id="skills">
          <div className="section-heading">
            <span className="section-label">02 / MY EXPERTISE</span>
            <h2>
              Skills & <span>Technologies.</span>
            </h2>
            <p>
              Technologies and concepts I&apos;m learning and working with.
            </p>
          </div>

          <div className="skills-grid">
            {skills.map((skill) => {
              const Icon = skill.icon;

              return (
                <div className="skill-card" key={skill.category}>
                  <div className="skill-icon">
                    <Icon size={26} />
                  </div>

                  <h3>{skill.category}</h3>

                  <div className="skill-tags">
                    {skill.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </Reveal>

      {/* PROJECTS SECTION */}
      <Reveal>
        <section className="projects section-padding" id="projects">
          <div className="section-heading">
            <span className="section-label">03 / SELECTED WORK</span>
            <h2>
              Projects I&apos;ve <span>explored.</span>
            </h2>
            <p>
              A collection of ideas, experiments and projects from my
              development journey.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className="project-top">
                  <span className="project-number">
                    {project.number}
                  </span>

                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title}`}
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link"
                >
                  View Project <ArrowUpRight size={17} />
                </a>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      {/* CONTACT SECTION */}
      <Reveal>
        <section className="contact section-padding" id="contact">
          <div className="contact-container">
            <span className="section-label">04 / GET IN TOUCH</span>

            <h2>
              Have an idea?
              <br />
              <span>Let&apos;s build it.</span>
            </h2>

            <p>
              Have a project, opportunity or just want to connect?
              Send me a message!
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Your Name</label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      name: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Your Email</label>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  maxLength={254}
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      email: e.target.value,
                    })
                  }
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message</label>
                <textarea
                  id="message"
                  placeholder="Write your message here..."
                  rows={6}
                  required
                  maxLength={5000}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      message: e.target.value,
                    })
                  }
                />
              </div>

              <button
                type="submit"
                className="primary-button"
                disabled={loading}
              >
                {loading ? "Sending..." : "Send Message"}
                <ArrowUpRight size={18} />
              </button>

              {status === "success" && (
                <p className="form-success">
                  Your message was sent successfully!
                </p>
              )}

              {status && status !== "success" && (
                <p className="form-error" role="alert">
                  {status}
                </p>
              )}
            </form>

            <div className="contact-socials">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.name} <ArrowUpRight size={15} />
                </a>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-content">
          <a href="#home" className="logo">
            SUBHA<span>.</span>
          </a>

          <p>Designed & built by Subhapriyan S.</p>

          <a href="#home" className="back-to-top">
            Back to top ↑
          </a>
        </div>

        <div className="footer-bottom">
          Copyright {currentYear ?? "…"} Subhapriyan S. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
