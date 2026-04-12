import { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useAchievements } from "../achievements";

type NodeColor = "cyan" | "violet" | "emerald" | "orange" | "pink" | "amber";
type SkillCategory =
  | "backend"
  | "frontend"
  | "databases"
  | "devops"
  | "architecture"
  | "services";

interface SkillNode {
  id: string;
  label: string;
  x: number;
  y: number;
  color: NodeColor;
  category: SkillCategory;
  summary: string;
}

interface SkillEdge {
  from: string;
  to: string;
}

const NODE_W = 110;
const NODE_H = 30;

// Layout: 5 levels left → right
// x anchors: 90 | 270 | 450 | 630 | 820
const NODES: SkillNode[] = [
  // ── Level 0: Foundations ────────────────────────────────────────────────────
  { id: "nodejs",     label: "Node.js",    x: 90,  y: 60,  color: "cyan",   category: "backend",  summary: "Runtime principal para APIs, workers e integrações." },
  { id: "typescript", label: "TypeScript", x: 90,  y: 120, color: "cyan",   category: "backend",  summary: "Tipagem forte para reduzir bugs em contratos e domínio." },
  { id: "go",         label: "Go",         x: 90,  y: 180, color: "cyan",   category: "backend",  summary: "Serviços simples, concorrentes e com boa previsibilidade." },
  { id: "python",     label: "Python",     x: 90,  y: 240, color: "cyan",   category: "backend",  summary: "Automação, scripts e integrações orientadas a dados." },
  { id: "react",      label: "React",      x: 90,  y: 390, color: "violet", category: "frontend", summary: "Interfaces componentizadas conectadas a APIs REST." },
  { id: "html",       label: "HTML",       x: 90,  y: 450, color: "violet", category: "frontend", summary: "Estrutura semântica para UIs acessíveis." },
  { id: "css",        label: "CSS",        x: 90,  y: 510, color: "violet", category: "frontend", summary: "Layout responsivo, estados visuais e sistemas de estilo." },

  // ── Level 1: Frameworks ──────────────────────────────────────────────────────
  { id: "nestjs",     label: "NestJS",       x: 270, y: 60,  color: "cyan",   category: "backend",  summary: "Módulos, providers e APIs escaláveis com TypeScript." },
  { id: "express",    label: "Express",      x: 270, y: 120, color: "cyan",   category: "backend",  summary: "Framework HTTP minimalista para APIs Node.js." },
  { id: "fastify",    label: "Fastify",      x: 270, y: 180, color: "cyan",   category: "backend",  summary: "Framework Node.js focado em performance e schemas." },
  { id: "gorillamux", label: "Gorilla Mux",  x: 270, y: 240, color: "cyan",   category: "backend",  summary: "Roteador HTTP para serviços Go simples e explícitos." },
  { id: "fastapi",    label: "FastAPI",      x: 270, y: 300, color: "cyan",   category: "backend",  summary: "APIs Python com tipagem, documentação e validação." },
  { id: "flask",      label: "Flask",        x: 270, y: 360, color: "cyan",   category: "backend",  summary: "Microframework Python para APIs e aplicações leves." },
  { id: "nextjs",     label: "Next.js",      x: 270, y: 430, color: "violet", category: "frontend", summary: "Apps React com rotas, SSR e integração backend." },
  { id: "vite",       label: "Vite",         x: 270, y: 490, color: "violet", category: "frontend", summary: "Build rápido para frontends modernos." },
  { id: "tailwind",   label: "Tailwind",     x: 270, y: 550, color: "violet", category: "frontend", summary: "Design system pragmático com utilitários." },

  // ── Level 2: Architecture & Databases ───────────────────────────────────────
  { id: "rest",       label: "REST APIs",   x: 450, y: 55,  color: "pink",    category: "architecture", summary: "Contratos HTTP claros, versionamento e observabilidade." },
  { id: "graphql",    label: "GraphQL",     x: 450, y: 115, color: "pink",    category: "architecture", summary: "Consultas orientadas a produto quando REST não basta." },
  { id: "websockets", label: "WebSockets",  x: 450, y: 175, color: "pink",    category: "architecture", summary: "Comunicação em tempo real para eventos de aplicação." },
  { id: "postgresql", label: "PostgreSQL",  x: 450, y: 275, color: "emerald", category: "databases",    summary: "Modelagem relacional, índices e queries consistentes." },
  { id: "mongodb",    label: "MongoDB",     x: 450, y: 335, color: "emerald", category: "databases",    summary: "Documentos flexíveis para domínios com schema variável." },
  { id: "mysql",      label: "MySQL",       x: 450, y: 395, color: "emerald", category: "databases",    summary: "Banco relacional comum em sistemas web e legados." },
  { id: "docker",     label: "Docker",      x: 450, y: 480, color: "orange",  category: "devops",       summary: "Ambientes reproduzíveis para desenvolvimento e deploy." },

  // ── Level 3: DevOps & Services ───────────────────────────────────────────────
  { id: "solid",      label: "SOLID",      x: 630, y: 55,  color: "pink",   category: "architecture", summary: "Design de código com contratos pequenos e testáveis." },
  { id: "cicd",       label: "CI/CD",      x: 630, y: 125, color: "orange", category: "devops",       summary: "Pipelines para build, validação e deploy previsíveis." },
  { id: "patterns",   label: "Patterns",   x: 630, y: 195, color: "pink",   category: "architecture", summary: "Aplicação seletiva de padrões sem overengineering." },
  { id: "kubernetes", label: "Kubernetes", x: 630, y: 310, color: "orange", category: "devops",       summary: "Orquestração de containers, workloads e serviços." },
  { id: "terraform",  label: "Terraform",  x: 630, y: 380, color: "orange", category: "devops",       summary: "Infraestrutura declarativa e versionada." },
  { id: "redis",      label: "Redis",      x: 630, y: 450, color: "amber",  category: "services",     summary: "Cache, filas leves e controle de estado temporário." },
  { id: "rabbitmq",   label: "RabbitMQ",   x: 630, y: 510, color: "amber",  category: "services",     summary: "Mensageria assíncrona com roteamento explícito." },

  // ── Level 4: Cloud ───────────────────────────────────────────────────────────
  { id: "s3",         label: "AWS S3",     x: 820, y: 55,  color: "orange",  category: "devops",    summary: "Storage de assets, backups e integrações cloud." },
  { id: "cloudfront", label: "CloudFront", x: 820, y: 125, color: "orange",  category: "devops",    summary: "Distribuição de conteúdo com baixa latência." },
  { id: "ecs",        label: "ECS",        x: 820, y: 195, color: "orange",  category: "devops",    summary: "Deploy de containers em produção na AWS." },
  { id: "route53",    label: "Route 53",   x: 820, y: 265, color: "orange",  category: "devops",    summary: "DNS e roteamento para aplicações AWS." },
  { id: "dynamodb",   label: "DynamoDB",   x: 820, y: 345, color: "emerald", category: "databases", summary: "NoSQL gerenciado para workloads serverless e escaláveis." },
  { id: "sqs",        label: "SQS",        x: 820, y: 415, color: "amber",   category: "services",  summary: "Filas gerenciadas para desacoplar processamento." },
  { id: "bullmq",     label: "BullMQ",     x: 820, y: 485, color: "amber",   category: "services",  summary: "Jobs e filas com Redis no ecossistema Node.js." },
];

const EDGES: SkillEdge[] = [
  { from: "nodejs",     to: "nestjs"     },
  { from: "nodejs",     to: "express"    },
  { from: "nodejs",     to: "fastify"    },
  { from: "typescript", to: "nestjs"     },
  { from: "rest",       to: "nestjs"     },
  { from: "graphql",    to: "nestjs"     },
  { from: "websockets", to: "nestjs"     },
  { from: "go",         to: "gorillamux" },
  { from: "python",     to: "fastapi"    },
  { from: "python",     to: "flask"      },
  { from: "react",      to: "nextjs"     },
  { from: "react",      to: "vite"       },
  { from: "css",        to: "tailwind"   },
  { from: "docker",     to: "kubernetes" },
  { from: "docker",     to: "ecs"        },
  { from: "redis",      to: "bullmq"     },
  { from: "nodejs",     to: "bullmq"     },
];

const LEVEL_LABELS = ["Foundations", "Frameworks", "Architecture", "DevOps", "Cloud"];
const LEVEL_X      = [90, 270, 450, 630, 820];
const DIVIDER_X    = [180, 360, 540, 725];

const COLORS: Record<NodeColor, { stroke: string; fill: string; text: string }> = {
  cyan:    { stroke: "#22d3ee", fill: "#082f49", text: "#e0f2fe" },
  violet:  { stroke: "#a78bfa", fill: "#2e1065", text: "#ede9fe" },
  emerald: { stroke: "#34d399", fill: "#022c22", text: "#d1fae5" },
  orange:  { stroke: "#fb923c", fill: "#431407", text: "#ffedd5" },
  pink:    { stroke: "#f472b6", fill: "#4a044e", text: "#fce7f3" },
  amber:   { stroke: "#fbbf24", fill: "#3b1f00", text: "#fef3c7" },
};

const LEGEND: { color: NodeColor; label: string }[] = [
  { color: "cyan",    label: "Backend"      },
  { color: "violet",  label: "Frontend"     },
  { color: "emerald", label: "Databases"    },
  { color: "orange",  label: "DevOps/Cloud" },
  { color: "pink",    label: "Architecture" },
  { color: "amber",   label: "Services"     },
];

export function SkillTree() {
  const { t } = useTranslation("common");
  const { unlock } = useAchievements();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState("nestjs");
  const uniqueHovered = useRef(new Set<string>());

  const nodeMap = new Map(NODES.map((n) => [n.id, n]));
  const selectedNode = nodeMap.get(selectedId) ?? NODES[0];

  const visitNode = (id: string) => {
    const node = nodeMap.get(id);
    if (!node) return;

    setSelectedId(id);
  };

  const handleEnter = (id: string) => {
    setHoveredId(id);
    visitNode(id);
    if (!uniqueHovered.current.has(id)) {
      uniqueHovered.current.add(id);
      if (uniqueHovered.current.size >= 5) unlock("SKILL_CHECKER");
    }
  };

  const activeId = hoveredId ?? selectedId;

  const connectedEdges = activeId
    ? EDGES.filter((e) => e.from === activeId || e.to === activeId)
    : [];

  const connectedIds = new Set(connectedEdges.flatMap((e) => [e.from, e.to]));

  const nodeOpacity = (id: string) => {
    if (!activeId) return 0.85;
    if (id === activeId) return 1;
    if (connectedIds.has(id)) return 0.9;
    return 0.25;
  };

  const edgeOpacity = (edge: SkillEdge) => {
    if (!activeId) return 0.25;
    return connectedEdges.includes(edge) ? 0.9 : 0.04;
  };

  const edgeStroke = (edge: SkillEdge) => {
    if (!connectedEdges.includes(edge)) return "#334155";
    return COLORS[nodeMap.get(edge.from)!.color].stroke;
  };

  const edgeWidth = (edge: SkillEdge) =>
    connectedEdges.includes(edge) ? 2 : 1;

  const dependencies = EDGES.filter((edge) => edge.to === selectedNode.id)
    .map((edge) => nodeMap.get(edge.from)?.label)
    .filter((label): label is string => label !== undefined);

  const unlocks = EDGES.filter((edge) => edge.from === selectedNode.id)
    .map((edge) => nodeMap.get(edge.to)?.label)
    .filter((label): label is string => label !== undefined);

  return (
    <div>
      {/* Legend */}
      <div className="flex flex-wrap justify-center gap-x-5 gap-y-1.5 mb-5">
        {LEGEND.map(({ color, label }) => (
          <div key={color} className="flex items-center gap-1.5">
            <span
              className="w-2.5 h-2.5 rounded-sm inline-block flex-shrink-0"
              style={{ backgroundColor: COLORS[color].stroke, opacity: 0.8 }}
            />
            <span className="text-slate-500 text-xs font-mono">{label}</span>
          </div>
        ))}
      </div>

      {/* SVG tree */}
      <div className="overflow-x-auto -mx-4 sm:-mx-0">
        <div style={{ minWidth: "880px" }}>
          <svg
            viewBox="0 0 920 615"
            style={{ width: "100%", height: "auto", display: "block" }}
          >
            <defs>
              <filter id="skill-glow" x="-60%" y="-60%" width="220%" height="220%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Dividers */}
            {DIVIDER_X.map((x) => (
              <line
                key={x}
                x1={x} y1={25} x2={x} y2={600}
                stroke="#1e293b"
                strokeWidth={1}
                strokeDasharray="4 6"
              />
            ))}

            {/* Level labels */}
            {LEVEL_LABELS.map((label, i) => (
              <text
                key={label}
                x={LEVEL_X[i]}
                y={14}
                textAnchor="middle"
                fill="#475569"
                fontSize={9}
                fontFamily="monospace"
                letterSpacing={0.8}
              >
                {label.toUpperCase()}
              </text>
            ))}

            {/* Edges */}
            {EDGES.map((edge, i) => {
              const from = nodeMap.get(edge.from)!;
              const to   = nodeMap.get(edge.to)!;
              const x1   = from.x + NODE_W / 2;
              const y1   = from.y;
              const x2   = to.x   - NODE_W / 2;
              const y2   = to.y;
              const mx   = (x1 + x2) / 2;
              return (
                <path
                  key={i}
                  d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                  stroke={edgeStroke(edge)}
                  strokeWidth={edgeWidth(edge)}
                  fill="none"
                  opacity={edgeOpacity(edge)}
                  style={{ transition: "opacity 0.15s" }}
                />
              );
            })}

            {/* Nodes */}
            {NODES.map((node) => {
              const c    = COLORS[node.color];
              const isHovered = node.id === activeId;
              const op   = nodeOpacity(node.id);

              return (
                <g
                  key={node.id}
                  transform={`translate(${node.x}, ${node.y})`}
                  onMouseEnter={() => handleEnter(node.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onClick={() => visitNode(node.id)}
                  onFocus={() => handleEnter(node.id)}
                  onBlur={() => setHoveredId(null)}
                  tabIndex={0}
                  aria-label={`${node.label}: ${node.summary}`}
                  style={{ cursor: "default" }}
                >
                  {/* Glow ring on hover */}
                  {isHovered && (
                    <rect
                      x={-NODE_W / 2 - 5}
                      y={-NODE_H / 2 - 5}
                      width={NODE_W + 10}
                      height={NODE_H + 10}
                      rx={9}
                      fill="none"
                      stroke={c.stroke}
                      strokeWidth={1.5}
                      opacity={0.35}
                      filter="url(#skill-glow)"
                    />
                  )}

                  {/* Node box */}
                  <rect
                    x={-NODE_W / 2}
                    y={-NODE_H / 2}
                    width={NODE_W}
                    height={NODE_H}
                    rx={5}
                    fill={c.fill}
                    stroke={c.stroke}
                    strokeWidth={isHovered ? 1.5 : 1}
                    opacity={op}
                    style={{ transition: "opacity 0.15s" }}
                  />

                  {/* Label */}
                  <text
                    x={0}
                    y={5}
                    textAnchor="middle"
                    fill={c.text}
                    fontSize={11}
                    fontFamily="monospace"
                    opacity={op}
                    style={{ transition: "opacity 0.15s", pointerEvents: "none" }}
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-[1fr_1fr]">
        <div className="border border-slate-800 bg-slate-900/70 rounded-lg p-4">
          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-1">
            {t("skills.tree.selected_node")}
          </p>
          <h3 className="text-white font-semibold text-lg">
            {selectedNode.label}
          </h3>
          <p className="text-slate-400 text-sm mt-2 leading-relaxed">
            {selectedNode.summary}
          </p>
        </div>
        <div className="border border-slate-800 bg-slate-900/70 rounded-lg p-4">
          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-2">
            {t("skills.tree.dependencies")}
          </p>
          <p className="text-slate-300 text-sm">
            {dependencies.length > 0
              ? dependencies.join(" + ")
              : t("skills.tree.foundation")}
          </p>
          <p className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mt-4 mb-2">
            {t("skills.tree.unlocks")}
          </p>
          <p className="text-slate-300 text-sm">
            {unlocks.length > 0
              ? unlocks.join(" + ")
              : t("skills.tree.cloud_delivery")}
          </p>
        </div>
      </div>
    </div>
  );
}
