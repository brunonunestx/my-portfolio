import { useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";

function useVisible() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, visible };
}

function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-28 px-6 ${className}`}>
      <div className="max-w-6xl mx-auto">{children}</div>
    </section>
  );
}

function SectionTitle({ title }: { title: string }) {
  return (
    <div className="mb-14">
      <h2 className="text-3xl font-bold text-white mb-3">{title}</h2>
      <div className="h-1 w-14 bg-cyan-400 rounded-full" />
    </div>
  );
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function HeroSection() {
  const { t } = useTranslation("common");

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center bg-grid-pattern relative overflow-hidden"
    >
      {/* Bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />

      {/* Glow blobs */}
      <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 py-32 w-full relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left">
            <p className="text-cyan-400 text-sm font-mono mb-3 animate-fade-in">
              &gt; {t("hero.greeting")}
            </p>

            <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-4 animate-fade-in animation-delay-100">
              {t("hero.name")}
            </h1>

            <h2 className="text-2xl lg:text-3xl font-semibold text-slate-400 mb-6 animate-fade-in animation-delay-200">
              <span className="text-cyan-400">{t("hero.role")}</span>
            </h2>

            <p className="text-slate-400 text-lg max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed animate-fade-in animation-delay-300">
              {t("hero.tagline")}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-in animation-delay-400">
              <a
                href="#contact"
                onClick={scrollToSection("contact")}
                className="bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/25 text-center"
              >
                {t("hero.cta_contact")}
              </a>
              <a
                href="https://github.com/brunonunestx"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-slate-600 hover:border-cyan-400/60 text-slate-300 hover:text-cyan-400 font-semibold px-8 py-3 rounded-full transition-all duration-300 flex items-center justify-center gap-2"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
                {t("hero.cta_github")}
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="flex-shrink-0 animate-fade-in animation-delay-200">
            <div className="relative">
              <div className="w-64 h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-2 border-cyan-400/40 shadow-2xl shadow-cyan-500/10 animate-float">
                <img
                  src="/assets/bruno.png"
                  alt="Bruno Nunes Teixeira"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute inset-0 rounded-full border border-cyan-400/15 scale-110 pointer-events-none" />
              <div className="absolute inset-0 rounded-full border border-cyan-400/8 scale-125 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 animate-float">
        <span className="text-xs font-mono tracking-widest uppercase">
          {t("hero.scroll_down")}
        </span>
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </div>
    </section>
  );
}

// ─── About ───────────────────────────────────────────────────────────────────

function AboutSection() {
  const { t } = useTranslation("common");
  const { ref, visible } = useVisible();

  const differentials = t("about.differentials", {
    returnObjects: true,
  }) as string[];

  return (
    <Section id="about" className="bg-slate-900/40">
      <div
        ref={ref}
        className={`transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <SectionTitle title={t("about.title")} />
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-slate-300 text-lg leading-relaxed">
              {t("about.description")}
            </p>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-5 text-sm uppercase tracking-widest text-cyan-400/80">
              {t("about.differentials_title")}
            </h3>
            <ul className="space-y-3">
              {differentials.map((item) => (
                <li key={item} className="flex gap-3 text-slate-400 text-sm">
                  <span className="text-cyan-400 mt-0.5 flex-shrink-0 font-bold">
                    ▸
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}

// ─── Skills ──────────────────────────────────────────────────────────────────

const SKILL_CATEGORIES = [
  {
    key: "backend",
    skills: ["Node.js", "NestJS", "TypeScript", "Go", "Python"],
    color: "cyan",
  },
  {
    key: "frontend",
    skills: ["React", "Next.js", "Vite", "Tailwind", "HTML", "CSS"],
    color: "violet",
  },
  {
    key: "databases",
    skills: ["PostgreSQL", "MongoDB", "MySQL", "DynamoDB"],
    color: "emerald",
  },
  {
    key: "devops",
    skills: [
      "Docker",
      "Kubernetes",
      "Terraform",
      "AWS S3",
      "CloudFront",
      "ECS",
      "Route 53",
    ],
    color: "orange",
  },
  {
    key: "architecture",
    skills: [
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "CI/CD",
      "SOLID",
      "Design Patterns",
    ],
    color: "pink",
  },
  {
    key: "services",
    skills: ["RabbitMQ", "SQS", "Redis", "BullMQ"],
    color: "amber",
  },
] as const;

type SkillColor = (typeof SKILL_CATEGORIES)[number]["color"];

const CHIP_BORDER_CLASSES: Record<SkillColor, string> = {
  cyan: "border-l-cyan-500/80",
  violet: "border-l-violet-500/80",
  emerald: "border-l-emerald-500/80",
  orange: "border-l-orange-500/80",
  pink: "border-l-pink-500/80",
  amber: "border-l-amber-500/80",
};

const LABEL_COLOR_CLASSES: Record<SkillColor, string> = {
  cyan: "text-cyan-400",
  violet: "text-violet-400",
  emerald: "text-emerald-400",
  orange: "text-orange-400",
  pink: "text-pink-400",
  amber: "text-amber-400",
};

function SkillsSection() {
  const { t } = useTranslation("common");
  const { ref, visible } = useVisible();

  return (
    <Section id="skills">
      <div
        ref={ref}
        className={`transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <SectionTitle title={t("skills.title")} />
        <div className="space-y-5">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.key}
              className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4"
            >
              <span
                className={`sm:hidden text-xs font-mono uppercase tracking-wider ${LABEL_COLOR_CLASSES[cat.color]}`}
              >
                {t(`skills.${cat.key}`)}
              </span>
              <div className="hidden sm:flex items-center gap-4 w-28 flex-shrink-0 justify-end">
                <span
                  className={`text-xs font-mono uppercase tracking-wider ${LABEL_COLOR_CLASSES[cat.color]}`}
                >
                  {t(`skills.${cat.key}`)}
                </span>
              </div>
              <div className="w-px self-stretch bg-slate-800 flex-shrink-0 hidden sm:block" />
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`bg-slate-900/70 border border-slate-800 border-l-[3px] ${CHIP_BORDER_CLASSES[cat.color]} font-mono text-xs px-3.5 py-2 rounded-md whitespace-nowrap text-slate-300`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────

const EXPERIENCE_KEYS = [
  { key: "scoder", current: true },
  { key: "smartagri_jr", current: false },
  { key: "smartagri_intern", current: false },
] as const;

function ExperienceSection() {
  const { t } = useTranslation("common");
  const { ref, visible } = useVisible();

  return (
    <Section id="experience" className="bg-slate-900/40">
      <div
        ref={ref}
        className={`transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <SectionTitle title={t("experience.title")} />

        <div className="relative">
          {/* Vertical timeline line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-slate-800 md:left-[19px]" />

          <div className="space-y-6">
            {EXPERIENCE_KEYS.map(({ key, current }) => {
              const items = t(`experience.jobs.${key}.items`, {
                returnObjects: true,
              }) as string[];

              return (
                <div key={key} className="flex gap-6">
                  {/* Timeline dot */}
                  <div className="flex-shrink-0 pt-5 relative z-10">
                    <div
                      className={`w-10 h-10 rounded-full border-2 flex items-center justify-center ${
                        current
                          ? "border-cyan-400 bg-slate-950"
                          : "border-slate-700 bg-slate-950"
                      }`}
                    >
                      {current ? (
                        <div className="w-3 h-3 bg-cyan-400 rounded-full animate-pulse-dot" />
                      ) : (
                        <div className="w-2.5 h-2.5 bg-slate-600 rounded-full" />
                      )}
                    </div>
                  </div>

                  {/* Card */}
                  <div className="flex-1 bg-slate-900/80 border border-slate-800 rounded-2xl p-6 mb-2 hover:border-slate-700 transition-colors duration-300">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
                      <h3 className="text-white font-bold text-lg">
                        {t(`experience.jobs.${key}.title`)}
                      </h3>
                      {current && (
                        <span className="text-xs bg-cyan-500/15 text-cyan-400 border border-cyan-500/30 px-2.5 py-0.5 rounded-full">
                          {t("experience.present")}
                        </span>
                      )}
                    </div>
                    <p className="text-cyan-400 font-medium text-sm mb-1">
                      {t(`experience.jobs.${key}.company`)}
                    </p>
                    <p className="text-slate-500 text-xs mb-5 font-mono">
                      {t(`experience.jobs.${key}.period`)}
                    </p>
                    <ul className="space-y-2">
                      {items.map((item, i) => (
                        <li
                          key={i}
                          className="flex gap-2.5 text-slate-400 text-sm"
                        >
                          <span className="text-cyan-400/70 mt-0.5 flex-shrink-0">
                            ▸
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Section>
  );
}

// ─── Education ───────────────────────────────────────────────────────────────

function EducationSection() {
  const { t } = useTranslation("common");
  const { ref, visible } = useVisible();

  return (
    <Section id="education">
      <div
        ref={ref}
        className={`transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <SectionTitle title={t("education.title")} />
        <div className="grid md:grid-cols-2 gap-5">
          {(["inatel", "ete"] as const).map((key) => (
            <div
              key={key}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-colors duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-cyan-400/10 border border-cyan-400/20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-6 h-6 text-cyan-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 14l9-5-9-5-9 5 9 5zm0 0v6m0-6l-3.5 2M12 20l3.5-2"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-white font-bold mb-1">
                    {t(`education.items.${key}.degree`)}
                  </h3>
                  <p className="text-cyan-400 font-medium text-sm mb-1">
                    {t(`education.items.${key}.school`)}
                  </p>
                  <p className="text-slate-500 text-xs font-mono">
                    {t(`education.items.${key}.period`)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ─── Contact ─────────────────────────────────────────────────────────────────

function ContactSection() {
  const { t } = useTranslation("common");
  const { ref, visible } = useVisible();

  const contacts = [
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
      label: t("contact.email_label"),
      value: "brunont1211@gmail.com",
      href: "mailto:brunont1211@gmail.com",
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      ),
      label: t("contact.phone_label"),
      value: "(35) 98408-2094",
      href: "tel:+5535984082094",
    },
    {
      icon: (
        <svg
          className="w-6 h-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
      label: t("contact.location_label"),
      value: "Conceição dos Ouros — MG",
      href: null,
    },
  ];

  return (
    <Section id="contact" className="bg-slate-900/40">
      <div
        ref={ref}
        className={`transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <SectionTitle title={t("contact.title")} />
        <p className="text-slate-400 text-lg mb-12 -mt-8">
          {t("contact.subtitle")}
        </p>

        <div className="grid md:grid-cols-3 gap-5 mb-12">
          {contacts.map((contact) => (
            <div
              key={contact.label}
              className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-400/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 bg-cyan-400/10 border border-cyan-400/20 rounded-xl flex items-center justify-center text-cyan-400 mb-4 group-hover:bg-cyan-400/15 transition-colors">
                {contact.icon}
              </div>
              <p className="text-slate-500 text-xs mb-1.5 uppercase tracking-wider">
                {contact.label}
              </p>
              {contact.href !== null ? (
                <a
                  href={contact.href}
                  className="text-slate-200 font-medium hover:text-cyan-400 transition-colors text-sm"
                >
                  {contact.value}
                </a>
              ) : (
                <p className="text-slate-200 font-medium text-sm">
                  {contact.value}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="flex justify-center">
          <a
            href="https://github.com/brunonunestx"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white px-6 py-3 rounded-full transition-all duration-300 text-sm font-medium"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path
                fillRule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                clipRule="evenodd"
              />
            </svg>
            github.com/brunonunestx
          </a>
        </div>
      </div>
    </Section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <EducationSection />
      <ContactSection />
    </main>
  );
}
