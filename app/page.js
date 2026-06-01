'use client';

import { useEffect, useState } from 'react';

const THEME_STORAGE_KEY = 'portfolio-theme';

const experience = [
  {
    range: 'March 2024 - Present',
    role: 'SHL · Software Engineer',
    summary:
      'Leading development across cloud-native backend services for assessment, messaging, scoring, and media-processing platforms on AWS.',
    points: [
      'Built mediactl, a Go toolkit for probing, benchmarking, and converting media across multiple workflows.',
      'Introduced container-aware FFmpeg execution and analysis paths to improve reliability in media pipelines.',
      'Designed a distributed OpenTelemetry tracing platform with Grafana Tempo, Jaeger, Docker, S3, Memcached, and NGINX.',
      'Developed a consent-aware WhatsApp notification platform for reusable candidate communication workflows.',
      'Expanded automated test coverage across four repositories and reviewed more than 200 pull requests.',
    ],
  },
  {
    range: 'January 2022 - March 2024',
    role: 'SHL · Associate Software Engineer',
    summary:
      'Built and maintained distributed microservices in Go, Python, and PHP for AWS-based assessment and scoring systems.',
    points: [
      'Integrated S3, SQS, SNS, and IAM into scalable media, transcription, and scoring workflows.',
      'Delivered backend systems for video processing, data migration, and live coding assessments.',
      'Deployed Dockerized services and implemented REST APIs using Flask, Django, and FastAPI.',
    ],
  },
];

const projects = [
  {
    kicker: 'Go · FFmpeg · Docker',
    title: 'mediactl',
    description:
      'An intelligent media-processing toolkit with smart ffprobe analysis, dynamic command generation, runtime abstraction, and hardened Docker sandbox execution.',
  },
  {
    kicker: 'OpenTelemetry · Grafana · Jaeger',
    title: 'Observability Platform',
    description:
      'A distributed tracing stack for asynchronous scoring services, validated at 15,000 traces and roughly 250-300 traces per second.',
  },
  {
    kicker: 'Go · AWS · MySQL',
    title: 'WhatsApp Notification Service',
    description:
      'A consent-compliant messaging service for candidate communication workflows with reusable templates and asynchronous delivery.',
  },
  {
    kicker: 'Go · Python · AWS',
    title: 'Video Interview Scoring System',
    description:
      'A distributed backend platform for cloud-based media workflows and scalable scoring pipelines.',
  },
  {
    kicker: 'Node.js · WebSocket · Docker',
    title: 'Language Server for Live Coding',
    description:
      'A real-time language server supporting eight programming languages for coding assessments on AWS Fargate.',
  },
];

const stack = [
  ['Languages', 'Go, Python, PHP, JavaScript, TypeScript, SQL'],
  ['Backend Systems', 'Microservices, REST APIs, distributed systems, concurrency, asynchronous workflows, system design'],
  ['Media & Platform', 'FFmpeg, ffprobe, media processing, OpenTelemetry, Grafana Tempo, Jaeger'],
  ['Cloud & DevOps', 'AWS, Docker, S3, SQS, SNS, IAM, NGINX, CI/CD'],
  ['Frameworks & Data', 'FastAPI, Flask, Django, MySQL, MongoDB'],
  ['Practices', 'Code reviews, automated testing, performance optimization, observability, design patterns, OOP'],
];

const principles = [
  ['Make complexity legible', 'Good systems expose their state clearly. Observability and tooling are part of the product, not afterthoughts.'],
  ['Prefer durable abstractions', 'I bias toward reusable libraries, controllable workflows, and deployment paths that make future work cheaper.'],
  ['Ship with evidence', 'I value measurable validation: trace throughput, CI confidence, runtime benchmarking, and operational reliability.'],
];

export default function HomePage() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = (nextTheme, persist = true) => {
      root.dataset.theme = nextTheme;
      setTheme(nextTheme);

      if (persist) {
        window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
      }
    };

    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
    applyTheme(savedTheme || root.dataset.theme || (mediaQuery.matches ? 'dark' : 'light'), Boolean(savedTheme));

    const handlePreferenceChange = (event) => {
      if (!window.localStorage.getItem(THEME_STORAGE_KEY)) {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    };

    mediaQuery.addEventListener('change', handlePreferenceChange);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -8% 0px',
      },
    );

    document.querySelectorAll('.reveal').forEach((element, index) => {
      element.style.transitionDelay = `${index * 70}ms`;
      observer.observe(element);
    });

    return () => {
      mediaQuery.removeEventListener('change', handlePreferenceChange);
      observer.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    setTheme(nextTheme);
  };

  return (
    <div className="page-shell">
      <header className="topbar">
        <a className="wordmark" href="#home">
          AV
        </a>
        <div className="topbar-actions">
          <nav className="nav">
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
          </nav>
          <button
            className="theme-toggle"
            type="button"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? (
              <svg className="theme-toggle__icon" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="3.75" />
                <path d="M12 2.25v2.1M12 19.65v2.1M21.75 12h-2.1M4.35 12h-2.1M18.89 5.11l-1.48 1.48M6.59 17.41l-1.48 1.48M18.89 18.89l-1.48-1.48M6.59 6.59 5.11 5.11" />
              </svg>
            ) : (
              <svg className="theme-toggle__icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.45 15.5A8.5 8.5 0 0 1 8.5 3.55 8.5 8.5 0 1 0 20.45 15.5Z" />
              </svg>
            )}
          </button>
        </div>
      </header>

      <main id="home">
        <section className="hero section reveal">
          <div className="hero-copy">
            <p className="eyebrow">Backend &amp; Platform Engineer</p>
            <h1>Building reliable systems for media, messaging, scoring, and scale.</h1>
            <p className="lede">
              I design cloud-native backend platforms with a bias for observability, asynchronous workflows, and pragmatic engineering rigor. My recent work spans Go services, AWS infrastructure, distributed tracing, and media-processing pipelines that need to hold up under real production load.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">
                Get in touch
              </a>
              <a className="button secondary" href="./AkshayResume.pdf" target="_blank" rel="noreferrer">
                View resume
              </a>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="status-card">
              <p className="panel-label">Currently</p>
              <p className="panel-value">Software Engineer at SHL</p>
              <p className="panel-meta">Gurugram, Haryana, India</p>
            </div>
            <div className="impact-grid">
              <article>
                <span>12+</span>
                <p>cloud-native backend services owned and maintained</p>
              </article>
              <article>
                <span>4</span>
                <p>repositories strengthened through expanded automated test coverage</p>
              </article>
              <article>
                <span>200+</span>
                <p>pull requests reviewed across multiple repositories</p>
              </article>
              <article>
                <span>7+</span>
                <p>media-processing workflows automated through dynamic FFmpeg pipelines</p>
              </article>
            </div>
          </aside>
        </section>

        <section className="section summary reveal">
          <div className="section-heading">
            <p className="eyebrow">Theme</p>
            <h2>Editorial by design, systems-minded by default.</h2>
          </div>
          <div className="summary-grid">
            <article>
              <h3>Platform reliability</h3>
              <p>I work on the backend surfaces that teams rely on when throughput, traceability, and delivery confidence matter more than novelty.</p>
            </article>
            <article>
              <h3>Media and workflow depth</h3>
              <p>From FFmpeg orchestration to asynchronous scoring services, I build the glue that turns complex pipelines into predictable systems.</p>
            </article>
            <article>
              <h3>Engineering leverage</h3>
              <p>The strongest results in my resume come from reusable tooling, better visibility, and stronger delivery standards across teams.</p>
            </article>
          </div>
        </section>

        <section className="section timeline reveal" id="work">
          <div className="section-heading">
            <p className="eyebrow">Experience</p>
            <h2>Backend ownership across platform-critical systems.</h2>
          </div>
          <div className="timeline-list">
            {experience.map((item) => (
              <article className="timeline-item" key={`${item.range}-${item.role}`}>
                <div className="timeline-meta">
                  <p>{item.range}</p>
                  <span>{item.role}</span>
                </div>
                <div className="timeline-content">
                  <p>{item.summary}</p>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects reveal" id="projects">
          <div className="section-heading">
            <p className="eyebrow">Selected Projects</p>
            <h2>Projects that reflect systems depth rather than surface polish.</h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <p className="project-kicker">{project.kicker}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section stack reveal" id="stack">
          <div className="section-heading">
            <p className="eyebrow">Technical Stack</p>
            <h2>Core tools across backend, cloud, and delivery.</h2>
          </div>
          <div className="stack-grid">
            {stack.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section education reveal">
          <div className="section-heading">
            <p className="eyebrow">Education</p>
            <h2>Formal grounding in computer science.</h2>
          </div>
          <div className="education-card">
            <div>
              <p className="panel-label">2018 - 2022</p>
              <h3>Dr. A. P. J. Abdul Kalam Technical University</h3>
            </div>
            <div>
              <p>B.Tech in Computer Science</p>
              <span>Lucknow, Uttar Pradesh, India</span>
            </div>
          </div>
        </section>

        <section className="section philosophy reveal">
          <div className="section-heading">
            <p className="eyebrow">Approach</p>
            <h2>What I optimize for when the system is real.</h2>
          </div>
          <div className="principles">
            {principles.map(([title, description]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer section reveal" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Available for backend, platform, and systems engineering roles.</h2>
        </div>
        <div className="contact-links">
          <a href="mailto:akshay.verma@myyahoo.com">akshay.verma@myyahoo.com</a>
          <a href="tel:+917318546023">+91 7318546023</a>
          <a href="https://www.linkedin.com/in/akshay-verma-44a299198" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://github.com/Akshay-Verma-CS" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </footer>
    </div>
  );
}
