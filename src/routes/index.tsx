import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ArrowRight,
  GraduationCap,
  Code2,
  Wrench,
  Sparkles,
  Trophy,
  Award,
  Languages as LanguagesIcon,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

const NAV = [
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Recognition", href: "#recognition" },
  { label: "Contact", href: "#contact" },
];

const EDUCATION = [
  {
    period: "2023 – 2027",
    title: "B.E. CSE — IoT with Cyber Security including Blockchain Technology",
    place: "SNS Institution",
  },
  {
    period: "2021 – 2023",
    title: "Higher Secondary — Physics, Chemistry, Maths",
    place: "Vailankanni Matriculation Higher Secondary School",
  },
];

const SKILLS = [
  { label: "Programming Languages", icon: Code2, items: ["Python", "Java", "HTML", "CSS"] },
  { label: "Core Concepts", icon: Sparkles, items: ["OOP", "DBMS", "Data Structures", "Agile", "Scrum"] },
  { label: "Tools & Technologies", icon: Wrench, items: ["GitHub", "Figma", "Canva", "FlutterFlow"] },
  {
    label: "Soft Skills",
    icon: Trophy,
    items: ["Problem Solving", "Communication", "Team Collaboration", "Analytical Thinking"],
  },
];

const EXPERIENCE = [
  {
    period: "2026",
    role: "Full Stack Development Intern",
    company: "Thiranex",
    points: ["Worked on full stack web development projects using modern technologies and best practices."],
  },
  {
    period: "2025",
    role: "UI/UX Design Intern",
    company: "CodSoft",
    points: [
      "Designed user-centered wireframes and prototypes using Figma.",
      "Focused on usability, accessibility and responsive design principles.",
    ],
  },
  {
    period: "2024",
    role: "Python Programming Intern",
    company: "CodSoft",
    points: [
      "Built Python-based solutions for real-world problems.",
      "Automated tasks and improved debugging efficiency.",
    ],
  },
  {
    period: "2023",
    role: "Java Programming Intern",
    company: "PrepInsta",
    points: ["Developed, tested and debugged Java applications using core Java and OOP principles."],
  },
];

const PROJECTS = [
  {
    tag: "IoT + GenAI",
    title: "Cognitive Load Tracker",
    desc: "An IoT and GenAI-powered attention enhancer for students built with ESP32, a light sensor and a heart-rate sensor. Monitors stress levels in real time and provides AI-driven recommendations for improved focus.",
  },
  {
    tag: "Networking",
    title: "Thread Based Network Troubleshooting",
    desc: "A thread-based networking project that identifies and resolves concurrency issues, optimising network performance and ensuring reliable multi-threaded communication.",
  },
  {
    tag: "Full Stack",
    title: "Online Voting System",
    desc: "A secure online voting system with user authentication, vote casting and result management — designed for transparency, accuracy and a user-friendly interface.",
  },
];

const CERTIFICATIONS = [
  "Microsoft Azure Fundamentals (AI-900)",
  "MERN Stack Course — Udemy",
  "MERN Stack Course — Great Learning",
];

const ACHIEVEMENTS = [
  "Hackathon Participant — MSME",
  "Actively contributes to open-source projects and UI/UX design challenges",
];

const LANGUAGES = ["Tamil (Native)", "English (Fluent)", "German (Basic)"];

const CONTACT = {
  email: "soniyagovindh2123@gmail.com",
  phone: "+91 82201 04188",
  phoneHref: "tel:+918220104188",
  location: "Tirupattur, Tamil Nadu",
  linkedin: "https://www.linkedin.com/in/soniya-g-soniya-g-snsinstitutions",
  github: "https://github.com/soni-2123",
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as const } },
};

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      className="mb-12"
    >
      <p className="eyebrow mb-4">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      <span className="title-underline mt-5" />
    </motion.div>
  );
}

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <nav className="glass-card flex items-center justify-between rounded-full px-5 py-3">
            <a href="#top" className="font-serif text-xl italic text-primary">
              Soniya<span className="text-foreground">.</span>
            </a>
            <ul className="hidden items-center gap-7 text-xs font-semibold uppercase tracking-widest text-muted-foreground md:flex">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="transition-colors hover:text-primary">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              className="hidden rounded-full bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-widest text-primary-foreground shadow-lg shadow-primary/30 transition hover:bg-primary-dark md:inline-flex"
            >
              Hire Me
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden bg-secondary pt-40 pb-28">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 top-24 h-[520px] w-[520px] rounded-full"
          style={{
            background:
              "radial-gradient(circle at 30% 30%, rgba(249,115,22,0.28), rgba(251,146,60,0.12) 40%, transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full opacity-40"
          style={{
            background:
              "radial-gradient(circle, rgba(234,88,12,0.18), transparent 70%)",
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute right-16 top-40 h-72 w-72 rounded-full border border-primary/25"
        />

        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-[1.4fr_1fr] md:items-center">
          <motion.div initial="hidden" animate="show" variants={fadeUp}>
            <p className="eyebrow mb-6">Full Stack Developer · Aspiring Engineer</p>
            <h1 className="font-serif text-5xl leading-[1.02] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
              Soniya <span className="italic text-primary">G.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Motivated and passionate aspiring Full Stack Developer with a strong interest in building
              scalable, user-friendly web applications. Proficient in Python, Java, HTML, CSS and the MERN
              stack — eager to learn, solve real-world problems and contribute to impactful projects.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/30 transition hover:-translate-y-0.5 hover:bg-primary-dark hover:shadow-xl hover:shadow-primary/40"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-md border border-foreground/90 bg-transparent px-6 py-3 text-sm font-semibold text-foreground transition hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                Get in Touch
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden md:block"
          >
            <div className="relative mx-auto aspect-square w-full max-w-sm">
              <div
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "conic-gradient(from 180deg, #fb923c, #f97316, #ea580c, #fb923c)",
                  filter: "blur(40px)",
                  opacity: 0.35,
                }}
              />
              <div className="relative flex h-full w-full items-center justify-center rounded-full border border-primary/30 bg-white/60 backdrop-blur">
                <span className="font-serif text-8xl italic text-primary">SG</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Who I am" title="About Me" />
          <div className="grid gap-12 md:grid-cols-[1.2fr_1fr]">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              <p>
                I'm a Computer Science & Engineering student at SNS Institution, focused on IoT with Cyber
                Security and Blockchain Technology, with a genuine curiosity for how software can solve
                everyday problems.
              </p>
              <p>
                From building responsive interfaces to shipping full-stack projects with the MERN stack, I
                enjoy the entire craft — clean code, thoughtful UX and reliable systems.
              </p>
              <p>
                Based in Tirupattur, I've interned across full-stack, Python, Java and UI/UX roles, always
                trying to leave the codebase a little better than I found it.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { value: "4+", label: "Internships" },
                { value: "3", label: "Featured Projects" },
                { value: "3", label: "Certifications" },
                { value: "3", label: "Languages" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <p className="font-serif text-4xl text-primary">{s.value}</p>
                  <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Foundations" title="Education" />
          <div className="grid gap-6 md:grid-cols-2">
            {EDUCATION.map((e, i) => (
              <motion.div
                key={e.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className="group rounded-xl border border-border bg-card p-7 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">{e.period}</p>
                <h3 className="mt-2 font-serif text-2xl leading-snug text-foreground">{e.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{e.place}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="What I work with" title="Technical Skills" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {SKILLS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.label}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.08 }}
                  className="group rounded-xl border border-border bg-card p-6 shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg"
                >
                  <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">
                    {s.label}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <span
                        key={it}
                        className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-medium text-primary-dark transition hover:bg-primary hover:text-primary-foreground"
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="My journey" title="Experience" />
          <div className="relative border-l border-primary/25 pl-8">
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={exp.role + exp.company}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: i * 0.08 }}
                className="relative mb-12 last:mb-0"
              >
                <span className="absolute -left-[41px] top-2 grid h-5 w-5 place-items-center rounded-full border-2 border-primary bg-background">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">{exp.period}</p>
                <h3 className="mt-2 font-serif text-2xl text-foreground">{exp.role}</h3>
                <p className="text-primary-dark">{exp.company}</p>
                <ul className="mt-4 space-y-2 text-sm text-muted-foreground sm:text-base">
                  {exp.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-primary" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="What I've built" title="Projects" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p, i) => (
              <motion.article
                key={p.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-7 shadow-sm transition hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10"
              >
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary-light via-primary to-primary-dark transition-transform duration-500 group-hover:scale-x-100"
                />
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">{p.tag}</p>
                <h3 className="mt-3 font-serif text-2xl leading-tight text-foreground">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary opacity-0 transition group-hover:opacity-100">
                  Explore project <ArrowRight className="h-4 w-4" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition — Certifications + Achievements + Languages */}
      <section id="recognition" className="bg-secondary py-28">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading eyebrow="Recognition" title="Certifications & Achievements" />
          <div className="grid gap-6 lg:grid-cols-3">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="rounded-xl border border-border bg-card p-7 shadow-sm"
            >
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Award className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-2xl text-foreground">Certifications</h3>
              <ul className="mt-5 space-y-3">
                {CERTIFICATIONS.map((c) => (
                  <li key={c} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {c}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.1 }}
              className="rounded-xl border border-border bg-card p-7 shadow-sm"
            >
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Trophy className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-2xl text-foreground">Achievements & Activities</h3>
              <ul className="mt-5 space-y-3">
                {ACHIEVEMENTS.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {a}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.2 }}
              className="rounded-xl border border-border bg-card p-7 shadow-sm"
            >
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <LanguagesIcon className="h-5 w-5" />
              </div>
              <h3 className="font-serif text-2xl text-foreground">Languages</h3>
              <ul className="mt-5 space-y-3">
                {LANGUAGES.map((l) => (
                  <li key={l} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                    {l}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative overflow-hidden py-28">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(135deg, #fff7ed 0%, #ffffff 40%, #fff7ed 100%)",
          }}
        />
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="eyebrow mb-4"
          >
            Let's connect
          </motion.p>
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="section-title"
          >
            Get In Touch
          </motion.h2>
          <span className="mx-auto mt-5 block h-[3px] w-12 rounded-full bg-primary" />

          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-8 max-w-xl text-base text-muted-foreground sm:text-lg"
          >
            Open to internships, collaborations and exciting opportunities. Feel free to reach out —
            I typically reply within a day.
          </motion.p>

          <motion.a
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.15 }}
            href={`mailto:${CONTACT.email}`}
            className="mt-8 inline-block font-serif text-2xl italic text-primary underline-offset-8 transition hover:underline sm:text-3xl"
          >
            {CONTACT.email}
          </motion.a>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.2 }}
            className="mt-10 grid gap-4 sm:grid-cols-3"
          >
            {[
              { icon: Phone, label: CONTACT.phone, href: CONTACT.phoneHref },
              { icon: MapPin, label: CONTACT.location, href: `https://maps.google.com/?q=${encodeURIComponent(CONTACT.location)}` },
              { icon: Mail, label: "Email me", href: `mailto:${CONTACT.email}` },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <a
                  key={c.label}
                  href={c.href}
                  className="glass-card group flex items-center justify-center gap-3 rounded-xl px-5 py-4 text-sm font-medium text-foreground transition hover:-translate-y-1 hover:border-primary/40 hover:text-primary"
                >
                  <Icon className="h-4 w-4 text-primary" />
                  {c.label}
                </a>
              );
            })}
          </motion.div>

          <div className="mt-8 flex items-center justify-center gap-4">
            <a
              href={CONTACT.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={CONTACT.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-background py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-sm text-muted-foreground sm:flex-row">
          <p>
            © {new Date().getFullYear()} Soniya G. Crafted with care.
          </p>
          <p className="font-serif italic text-primary">Full Stack Developer · Tirupattur</p>
        </div>
      </footer>
    </div>
  );
}
