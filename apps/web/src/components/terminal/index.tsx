import {
  useState,
  useRef,
  useEffect,
  type KeyboardEvent,
} from "react";
import { useTranslation } from "react-i18next";
import { useAchievements } from "../achievements";

interface Line {
  type: "input" | "output" | "error";
  text: string;
}

type SkillCategory =
  | "backend"
  | "frontend"
  | "databases"
  | "devops"
  | "architecture"
  | "services";

interface SkillGroup {
  category: SkillCategory;
  label: string;
  items: string[];
}

interface ParsedCommand {
  name: string;
  args: string[];
  flags: Map<string, string | true>;
}

const HELP_LINES = [
  "Available commands:",
  "  whoami       — who is this guy?",
  "  about        — short bio",
  "  skills       — tech stack",
  "  skills --filter backend",
  "  skills --json",
  "  experience   — work history",
  "  contact      — get in touch",
  "  github       — open GitHub profile",
  "  clear        — clear terminal",
  "  exit         — close terminal",
];

function getAboutLines(lang: string): string[] {
  if (lang === "pt-BR") {
    return [
      "Desenvolvedor Fullstack com foco em backend.",
      "Especializado em arquiteturas escaláveis, APIs robustas",
      "e automação de infraestrutura na AWS.",
      "Atualmente @ Scoder — plataforma SaaS B2B.",
    ];
  }
  return [
    "Fullstack Developer focused on backend.",
    "Specialized in scalable architectures, robust APIs",
    "and AWS infrastructure automation.",
    "Currently @ Scoder — B2B SaaS platform.",
  ];
}

function getExperienceLines(lang: string): string[] {
  if (lang === "pt-BR") {
    return [
      "► Desenvolvedor Fullstack @ Scoder           (atual)",
      "  NestJS · React · AWS · Plataforma SaaS B2B",
      "",
      "► Desenvolvedor Jr. @ Smart Agri        (2022-2023)",
      "  APIs NestJS · automação agrícola",
      "",
      "► Estagiário @ Smart Agri               (2021-2022)",
      "  Suporte ao desenvolvimento de APIs REST",
    ];
  }
  return [
    "► Fullstack Developer @ Scoder              (current)",
    "  NestJS · React · AWS · B2B SaaS platform",
    "",
    "► Junior Developer @ Smart Agri         (2022-2023)",
    "  NestJS APIs · agricultural automation",
    "",
    "► Intern @ Smart Agri                   (2021-2022)",
    "  REST API development support",
  ];
}

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "backend",
    label: "Backend",
    items: ["Node.js", "NestJS", "TypeScript", "Go", "Python"],
  },
  {
    category: "frontend",
    label: "Frontend",
    items: ["React", "Next.js", "Vite", "Tailwind", "HTML", "CSS"],
  },
  {
    category: "databases",
    label: "Databases",
    items: ["PostgreSQL", "MongoDB", "MySQL", "DynamoDB"],
  },
  {
    category: "devops",
    label: "DevOps",
    items: ["Docker", "Kubernetes", "Terraform", "AWS", "ECS", "S3"],
  },
  {
    category: "architecture",
    label: "Architecture",
    items: ["REST", "GraphQL", "WebSockets", "CI/CD", "SOLID"],
  },
  {
    category: "services",
    label: "Services",
    items: ["RabbitMQ", "SQS", "Redis", "BullMQ"],
  },
];

const WHOAMI_LINES = [
  "Bruno Nunes Teixeira",
  "Fullstack Developer — Backend Specialist",
  "Conceição dos Ouros, MG · Brazil",
  "github.com/brunonunestx",
];

const CONTACT_LINES = [
  "Email:    brunont1211@gmail.com",
  "Phone:    (35) 98408-2094",
  "GitHub:   github.com/brunonunestx",
  "Location: Conceição dos Ouros — MG",
];

function parseCommand(raw: string): ParsedCommand {
  const tokens = raw.trim().split(/\s+/).filter(Boolean);
  const [name = "", ...rest] = tokens;
  const flags = new Map<string, string | true>();
  const args: string[] = [];

  for (let i = 0; i < rest.length; i++) {
    const token = rest[i];
    if (token.startsWith("--")) {
      const [rawKey, inlineValue] = token.slice(2).split("=", 2);
      const next = rest[i + 1];
      if (inlineValue !== undefined) {
        flags.set(rawKey, inlineValue.toLowerCase());
      } else if (next !== undefined && !next.startsWith("--")) {
        flags.set(rawKey, next.toLowerCase());
        i++;
      } else {
        flags.set(rawKey, true);
      }
      continue;
    }
    args.push(token.toLowerCase());
  }

  return { name: name.toLowerCase(), args, flags };
}

function formatJson(value: unknown): string[] {
  return JSON.stringify(value, null, 2).split("\n");
}

function getSkillLines(command: ParsedCommand): string[] {
  const filterValue = command.flags.get("filter");
  const filter =
    typeof filterValue === "string"
      ? filterValue
      : command.args[0] ?? undefined;

  const groups =
    filter === undefined
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter(
          (group) => group.category === filter || group.label.toLowerCase() === filter,
        );

  if (groups.length === 0) {
    return [
      `unknown skills filter: ${filter}`,
      "valid filters: backend, frontend, databases, devops, architecture, services",
    ];
  }

  if (command.flags.has("json")) {
    return formatJson({
      filters: groups.map((group) => group.category),
      skills: groups.map((group) => ({
        category: group.category,
        items: group.items,
      })),
    });
  }

  return groups.map(
    (group) => `${group.label.padEnd(13, " ")} ${group.items.join(" · ")}`,
  );
}

function scrollToPortfolioSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

export function Terminal() {
  const { i18n } = useTranslation();
  const { unlock } = useAchievements();

  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([
    { type: "output", text: 'Type "help" to see available commands.' },
  ]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      unlock("HACKER");
    }
  }, [open, unlock]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  // Global shortcut Ctrl+`
  useEffect(() => {
    const handler = (e: globalThis.KeyboardEvent) => {
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const push = (newLines: string[], type: Line["type"] = "output") => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((text) => ({ type, text })),
    ]);
  };

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    const command = parseCommand(trimmed);

    setHistory((h) => [trimmed, ...h]);
    setHistIdx(-1);
    setLines((prev) => [...prev, { type: "input", text: `> ${trimmed}` }]);

    switch (command.name) {
      case "help":
        push(HELP_LINES);
        break;
      case "whoami":
        push(WHOAMI_LINES);
        break;
      case "about":
        scrollToPortfolioSection("about");
        push(getAboutLines(i18n.language));
        break;
      case "skills":
        scrollToPortfolioSection("skills");
        push(getSkillLines(command));
        break;
      case "experience":
        scrollToPortfolioSection("experience");
        push(getExperienceLines(i18n.language));
        break;
      case "contact":
        scrollToPortfolioSection("contact");
        push(CONTACT_LINES);
        break;
      case "github":
        push(["Opening github.com/brunonunestx ..."]);
        window.open("https://github.com/brunonunestx", "_blank");
        break;
      case "clear":
        setLines([]);
        break;
      case "exit":
      case "quit":
      case "close":
        setOpen(false);
        break;
      default:
        push([`command not found: ${command.name}  (type "help")`], "error");
    }

    setInput("");
  };

  const handleKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(next);
      if (history[next] !== undefined) setInput(history[next]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(histIdx - 1, -1);
      setHistIdx(next);
      setInput(next === -1 ? "" : (history[next] ?? ""));
    } else if (e.key === "Escape") {
      setOpen(false);
    }
  };

  return (
    <>
      {/* Floating button */}
      <button
        onClick={() => setOpen(true)}
        title="Open terminal (Ctrl+`)"
        className="fixed bottom-4 right-4 z-[200] bg-slate-900/90 border border-slate-700 hover:border-cyan-400/60 text-cyan-400 font-mono text-sm px-4 py-2.5 rounded-lg transition-all hover:bg-slate-800/90 shadow-lg hover:shadow-cyan-500/10"
      >
        &gt;_
      </button>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[250] flex items-end sm:items-center justify-center sm:p-6 bg-black/50 backdrop-blur-sm"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div
            className="w-full sm:max-w-2xl flex flex-col bg-slate-950 border border-slate-700 rounded-t-xl sm:rounded-xl overflow-hidden shadow-2xl shadow-black/60"
            style={{ height: "420px" }}
          >
            {/* Title bar */}
            <div className="flex items-center gap-2 px-4 py-3 bg-slate-900/80 border-b border-slate-800 flex-shrink-0">
              <div className="flex gap-1.5">
                <button
                  onClick={() => setOpen(false)}
                  className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 transition-colors"
                />
                <div className="w-3 h-3 rounded-full bg-amber-500/30" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/30" />
              </div>
              <span className="text-slate-500 text-xs font-mono mx-auto">
                brunonunestx@portfolio ~ %
              </span>
            </div>

            {/* Output */}
            <div className="flex-1 overflow-y-auto p-4 font-mono text-sm space-y-0.5">
              {lines.map((line, i) => (
                <div
                  key={i}
                  className={
                    line.type === "input"
                      ? "text-cyan-400"
                      : line.type === "error"
                        ? "text-red-400"
                        : "text-slate-300"
                  }
                >
                  {line.text || "\u00A0"}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input row */}
            <div className="flex items-center gap-2 px-4 py-3 border-t border-slate-800 flex-shrink-0">
              <span className="text-cyan-400 font-mono text-sm leading-none select-none">
                ›
              </span>
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKey}
                className="flex-1 bg-transparent text-slate-200 font-mono text-sm outline-none caret-cyan-400 placeholder-slate-600"
                placeholder="type a command..."
                spellCheck={false}
                autoComplete="off"
                autoCorrect="off"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
