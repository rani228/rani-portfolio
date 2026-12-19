import React from "react";
import { useEffect, useState } from "react";
import {
  ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone,
  Code2, Database, Layers3, Menu, X, Download, ExternalLink,
  BriefcaseBusiness, GraduationCap, Sparkles, MessageCircle, Send, Bot
} from "lucide-react";
import {
  FaBootstrap, FaCss3Alt, FaGitAlt, FaGithub, FaHtml5,
  FaJava, FaJs, FaNodeJs, FaReact
} from "react-icons/fa";
import {
  SiAngular, SiHibernate, SiMongodb, SiMysql,
  SiPostman, SiSpringboot, SiTypescript
} from "react-icons/si";

const skills = [
  { title: "Frontend", icon: Code2, items: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript (ES6+)", "React.js"] },
  { title: "Backend", icon: Layers3, items: ["Java", "Spring Boot", "Hibernate", "Node.js", "REST APIs"] },
  { title: "Database", icon: Database, items: ["MySQL", "SQL", "MongoDB"] },
  { title: "Tools & AI", icon: Sparkles, items: ["Git", "GitHub", "VS Code", "Postman", "Claude AI", "Cursor AI", "Antigravity IDE"] },
];

const projects = [
  {
    number: "01",
    name: "Chicken99",
    type: "Food Delivery Web Application",
    year: "2026",
    image: "/chicken99-preview.png",
    description: "A multi-vendor food delivery platform designed around customer, merchant, delivery rider and admin workflows. Includes cart customisation, payment integration and analytics features.",
    tech: ["Next.js 16", "TypeScript", "MySQL", "Razorpay", "Cloudinary", "Recharts", "jsPDF"],
  },
  {
    number: "02",
    name: "MahaAgri.AI",
    type: "Agriculture Marketplace",
    year: "2026",
    image: "/mahaagri-preview.webp",
    description: "An AI-driven agriculture marketplace with responsive interfaces for product listings, agricultural input categories, dealer profiles and service workflows.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Sanity CMS", "REST APIs"],
  },
  {
    number: "03",
    name: "NetMedicine",
    type: "Healthcare E-Commerce Website",
    year: "2025",
    image: "/netmedicine-preview.png",
    description: "A healthcare e-commerce application with authentication, product listings, shopping cart and order management, including an admin dashboard for managing products and orders.",
    tech: ["React.js", "Bootstrap", "Node.js", "JavaScript", "Tailwind CSS", "HTML", "MongoDB"],
  },
];

const experience = [
  {
    period: "First 6 months",
    role: "Software Developer Intern",
    detail: "Completed a six-month internship, gaining practical exposure to software development and working on real-world application tasks.",
  },
  {
    period: "Next 6 months",
    role: "Software Developer",
    detail: "Continued working with the same company for another six months after the internship, further developing practical skills and contributing to software work.",
  },
];

function skillLogo(item) {
  const logos = {
    "HTML5": FaHtml5,
    "CSS3": FaCss3Alt,
    "Bootstrap 5": FaBootstrap,
    "JavaScript (ES6+)": FaJs,
    "TypeScript": SiTypescript,
    "React.js": FaReact,
    "Angular": SiAngular,
    "Java": FaJava,
    "Spring Boot": SiSpringboot,
    "Hibernate": SiHibernate,
    "Node.js": FaNodeJs,
    "REST APIs": Code2,
    "MySQL": SiMysql,
    "SQL": Database,
    "MongoDB": SiMongodb,
    "Git": FaGitAlt,
    "GitHub": FaGithub,
    "VS Code": Code2,
    "Postman": SiPostman,
  };
  const Icon = logos[item] || Sparkles;
  return <Icon aria-hidden="true" />;
}

function SectionHeading({ eyebrow, title, text }) {
  return <div className="section-heading">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {text && <p>{text}</p>}
  </div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSkill, setActiveSkill] = useState("Frontend");
  const [activeTheme, setActiveTheme] = useState("teal");
  const [activeExperience, setActiveExperience] = useState(null);
  const [contactStatus, setContactStatus] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [chatDraft, setChatDraft] = useState("");
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", text: "Hello! I'm Rani's portfolio assistant. How can I help you today?" },
  ]);
  useEffect(() => {
    const revealElements = document.querySelectorAll(".scroll-reveal, .scroll-reveal-group");
    const revealImmediately = () => revealElements.forEach(element => element.classList.add("is-visible"));

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      revealImmediately();
      return;
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -35px 0px" });

    revealElements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  const closeMenu = () => setMenuOpen(false);
  const navItems = ["Home", "About", "Skills", "Experience", "Projects", "Education"];
  const submitContactForm = event => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();
    if (!/^[A-Za-z ]+$/.test(name)) {
      setContactStatus("Please use letters and spaces only for your name.");
      return;
    }

    const storageKey = "raniPortfolioContactSubmissions";
    try {
      const savedSubmissions = window.localStorage.getItem(storageKey);
      const submissions = savedSubmissions ? JSON.parse(savedSubmissions) : [];
      if (!Array.isArray(submissions)) {
        throw new Error("Stored contact submissions are not in the expected format.");
      }

      submissions.push({ name, email, message, submittedAt: new Date().toISOString() });
      window.localStorage.setItem(storageKey, JSON.stringify(submissions));
      form.reset();
      setContactStatus("Your message was saved in this browser. It has not been sent by email.");
    } catch (error) {
      console.error("Unable to save contact submission to local storage.", error);
      setContactStatus("Could not save your message in this browser. Please try again.");
    }
  };
  const submitChatMessage = event => {
    event.preventDefault();
    const text = chatDraft.trim();
    if (!text) return;
    setChatMessages(messages => [
      ...messages,
      { role: "user", text },
      { role: "assistant", text: "Thanks for your message! Use the contact form to send Rani a message." },
    ]);
    setChatDraft("");
  };

  return (
    <div className="site-shell" data-theme={activeTheme}>
      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>Rani Choramale</a>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Hire Me <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap hero-centered" id="home">
          <div className="hero-copy">
           
            <p className="hero-kicker">WELCOME TO MY PORTFOLIO</p>
            <h1>Hi, I'm<br /><span>Rani Choramale</span></h1>
            <h2>Software Developer</h2>
            <p className="hero-description">Turning ideas into fast, clean, and user-friendly web applications. I love solving real-world problems and building products that make a difference.</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">View Projects <ArrowUpRight size={17} /></a>
              <a className="button secondary" href="#contact">Contact Me</a>
              <a className="button secondary" href="/Rani-Choramale-Resume.pdf" target="_blank" rel="noreferrer"><Download size={17} />  Resume</a>
            </div>
           
          </div>
     
        </section>

        <section className="theme-picker section-wrap" aria-label="Choose portfolio theme">
          <h2>Choose Your Theme</h2>
          <div className="theme-options">
            {[
              { name: "purple", label: "Purple and pink" },
              { name: "rose", label: "Pink and red" },
              { name: "blue", label: "Blue" },
              { name: "sunset", label: "Orange and pink" },
              { name: "teal", label: "Green and cyan" },
            ].map(theme => <button
              type="button"
              key={theme.name}
              className={`theme-option theme-${theme.name}${activeTheme === theme.name ? " active" : ""}`}
              aria-label={`Use ${theme.label} theme`}
              aria-pressed={activeTheme === theme.name}
              onClick={() => setActiveTheme(theme.name)}
            />)}
          </div>
        </section>

        <section className="section-wrap about-section scroll-reveal" id="about">
          <SectionHeading eyebrow="" title="About Me" text="Get to know the developer behind the code." />
          <div className="about-grid">
            <div className="about-profile-card">
              <div className="about-profile-photo"><img src="/profile-photo.webp" alt="Rani Choramale" /></div>
              <h3>Rani Choramale</h3>
              <p className="about-role">Full Stack Developer</p>
              <p>I am an aspiring Software Developer with a Bachelor's degree in Computer Engineering. I have practical experience in software development and building responsive web applications using modern technologies.</p>
            </div>
            <div className="about-feature-list">
              <div className="about-feature"><span><Sparkles /></span><div><h3>Problem Solver</h3><p>Passionate about tackling complex challenges with elegant solutions</p></div></div>
              <div className="about-feature"><span><Code2 /></span><div><h3>Clean Architecture</h3><p>Building maintainable, scalable code that stands the test of time</p></div></div>
              <div className="about-feature"><span><BriefcaseBusiness /></span><div><h3>User-Centered</h3><p>Creating intuitive experiences that delight users</p></div></div>
            </div>
          </div>
          <div className="about-metrics">
            <div><strong>3+</strong><span>Projects Completed</span></div>
            <div><strong>1+</strong><span>Year of Experience</span></div>
            <div><strong>4</strong><span>Skill Categories</span></div>
          </div>
        </section>

        <section className="section-wrap scroll-reveal" id="skills">
          <SectionHeading eyebrow="
          " title="Technical Skills" text="Technologies and tools I have worked with or learned." />
          <div className="skills-layout">
            <div className="skills-tabs scroll-reveal-group" role="tablist" aria-label="Technical skill categories">
              {skills.map(({ title, icon: Icon }) => <button
                type="button"
                role="tab"
                aria-selected={activeSkill === title}
                className={activeSkill === title ? "skills-tab active" : "skills-tab"}
                key={title}
                onClick={() => setActiveSkill(title)}
              >
                {title}
              </button>)}
            </div>
            <div className="skills-showcase scroll-reveal-group" role="tabpanel">
              {skills.find(skill => skill.title === activeSkill)?.items.map(item => <article className="technology-card" key={item}>
                <span className={`technology-logo logo-${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}>{skillLogo(item)}</span>
                <h3>{item}</h3>
              </article>)}
            </div>
          </div>
        </section>

        <section className="section-wrap experience-section" id="experience">
          <SectionHeading eyebrow="" title="Work Experience" text="My professional journey and achievements" />
          <div className="experience-timeline">
            {experience.map((item, index) => <article
              className={`experience-item${activeExperience === index ? " active" : ""}`}
              key={item.period}
              role="button"
              tabIndex={0}
              aria-pressed={activeExperience === index}
              onClick={() => setActiveExperience(index)}
              onKeyDown={event => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setActiveExperience(index);
                }
              }}
            >
              <div className="experience-meta"><span>{index === 0 ? "Dec 2025 - Nov 2026" : "Dec 2025 - Nov 2026"}</span></div>
              <h3>{item.role}</h3>
              <p className="experience-company-name">TechKritika Software LLP</p>
              <p className="experience-detail">{item.detail}</p>
            </article>)}
          </div>
        </section>

        <section className="section-wrap education-section" id="education">
          <SectionHeading eyebrow="" title="Education" text="Academic background and achievements" />
          <div className="education-list">
            <article className="education-item">
              <div className="education-meta"><span>2022 – 2026</span><span>CGPA: 8.14</span></div>
              <h3>Bachelor of Engineering – Computer Engineering</h3>
              <p>Karmayogi Institute of Technology · Pandharpur, Maharashtra</p>
            </article>
            <article className="education-item">
              <div className="education-meta"><span>2021 – 2022</span><span>70.33%</span></div>
              <h3>Higher Secondary Certificate (HSC)</h3>
              <p>Maharashtra State Board</p>
            </article>
            <article className="education-item">
              <div className="education-meta"><span>2019 – 2020</span><span>78.20%</span></div>
              <h3>Secondary School Certificate (SSC)</h3>
              <p>Maharashtra State Board</p>
            </article>
          </div>
        </section>
        <section className="section-wrap projects-section" id="projects">
          <SectionHeading eyebrow="" title="Projects" text="Explore some of my recent work  projects" />
          <div className="projects-grid scroll-reveal-group">
            {projects.map(project => <article className="project-card" key={project.number}>
              <div className="project-art">
                {project.image
                  ? <img src={project.image} alt={`${project.name} project preview`} />
                  : <div className="art-window"><i /><i /><i /><div className="art-lines"><b /><b /><b /></div><div className="art-blocks"><span /><span /><span /></div></div>}
              </div>
              <div className="project-content"><p className="project-type">{project.type}</p><h3>{project.name}</h3><p className="project-description">{project.description}</p>
                <div className="skill-tags project-tags">{project.tech.map(t => <span key={t}>{t}</span>)}</div>
                <a className="project-link" href="https://github.com/rani228" target="_blank" rel="noreferrer">GitHub Profile <ArrowUpRight size={16} /></a>
              </div>
            </article>)}
          </div>
          <p className="project-footnote">Live demos are not listed because a live deployment link has not been provided yet.</p>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <SectionHeading eyebrow="GET IN TOUCH" title="Let's Connect" text="Have an opportunity or want to discuss a project? Feel free to reach out." />
            <div className="contact-layout">
              <div className="contact-information">
                <h3>Contact Information</h3>
                <a href="mailto:ranichoramale7@gmail.com" className="contact-method">
                  <span className="contact-method-icon"><Mail /></span>
                  <span><small>Email</small><b>ranichoramale7@gmail.com</b></span>
                </a>
                <a href="tel:+919021844023" className="contact-method">
                  <span className="contact-method-icon"><Phone /></span>
                  <span><small>Phone</small><b>+91 9021844023</b></span>
                </a>
                <div className="contact-method">
                  <span className="contact-method-icon"><MapPin /></span>
                  <span><small>Location</small><b>Pune, Maharashtra, India</b></span>
                </div>
                <p className="contact-follow-label">Follow Me</p>
                <div className="contact-socials">
                  <a href="https://www.linkedin.com/in/rani-choramale-04aaa0323/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
                  <a href="https://github.com/rani228" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
                  <a href="mailto:ranichoramale7@gmail.com" aria-label="Email"><Mail /></a>
                </div>
              </div>
              <form className="contact-form" onSubmit={submitContactForm}>
                <h3>Send a Message</h3>
                <label htmlFor="contact-name">Your Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  placeholder="Your name"
                  autoComplete="name"
                  pattern="[A-Za-z ]+"
                  title="Use letters and spaces only."
                  onChange={event => {
                    event.target.value = event.target.value.replace(/[^A-Za-z ]/g, "");
                  }}
                  required
                />
                <label htmlFor="contact-email">Email Address</label>
                <input id="contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
                <label htmlFor="contact-message">Message</label>
                <textarea id="contact-message" name="message" placeholder="Your message here..." rows="5" required />
                <button className="button primary contact-submit" type="submit"><ArrowUpRight size={17} /> Send Message</button>
                {contactStatus && <p className={`contact-status${contactStatus.startsWith("Your message") ? " success" : " error"}`} role="status">{contactStatus}</p>}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <p><span>© {new Date().getFullYear()} Rani Choramale. All rights reserved.</span><span>Designed & built with care.</span></p>
      </footer>

      <div className="chat-widget">
        {chatOpen && <section className="chat-panel" id="portfolio-chat" aria-label="Portfolio assistant">
          <header className="chat-header">
            <Bot aria-hidden="true" />
            <h2>Portfolio Assistant</h2>
            <button type="button" className="chat-close" aria-label="Close chat" onClick={() => setChatOpen(false)}><X /></button>
          </header>
          <div className="chat-messages" role="log" aria-live="polite">
            {chatMessages.map((message, index) => <p className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
              {message.role === "assistant" && <Bot aria-hidden="true" />}
              <span>{message.text}</span>
            </p>)}
          </div>
          <form className="chat-form" onSubmit={submitChatMessage}>
            <input
              aria-label="Ask the portfolio assistant"
              placeholder="Ask about Rani..."
              value={chatDraft}
              onChange={event => setChatDraft(event.target.value)}
            />
            <button type="submit" aria-label="Send message"><Send /></button>
          </form>
        </section>}
        <button
          type="button"
          className="chat-toggle"
          aria-label={chatOpen ? "Close portfolio assistant" : "Open portfolio assistant"}
          aria-expanded={chatOpen}
          aria-controls="portfolio-chat"
          onClick={() => setChatOpen(open => !open)}
        >
          {chatOpen ? <X /> : <MessageCircle />}
        </button>
      </div>
    </div>
  );
}