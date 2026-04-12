import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useTranslation } from "react-i18next";

export type AchievementId =
  | "ONLINE"
  | "STALKER"
  | "POLYGLOT"
  | "HACKER"
  | "SKILL_CHECKER";

interface AchievementDef {
  id: AchievementId;
  icon: string;
  imageSrc: string;
}

const DEFS: AchievementDef[] = [
  {
    id: "ONLINE",
    icon: "◉",
    imageSrc: "/assets/Distintivo de conquista online.png",
  },
  {
    id: "STALKER",
    icon: "◈",
    imageSrc: "/assets/Lupa sobre pilha de papéis.png",
  },
  {
    id: "POLYGLOT",
    icon: "◎",
    imageSrc: "/assets/Globo colorido com símbolo de código.png",
  },
  {
    id: "HACKER",
    icon: "▣",
    imageSrc: "/assets/Terminal moderno com prompt verde.png",
  },
  {
    id: "SKILL_CHECKER",
    icon: "◐",
    imageSrc: "/assets/Árvore de habilidades colorida e conectada.png",
  },
];

const DEFINED_IDS = new Set<AchievementId>(DEFS.map((def) => def.id));

interface AchievementsContextValue {
  unlocked: Set<AchievementId>;
  unlock: (id: AchievementId) => void;
}

const AchievementsContext = createContext<AchievementsContextValue | null>(
  null,
);

const STORAGE_KEY = "portfolio_achievements";

function loadFromStorage(): Set<AchievementId> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return new Set();
    return new Set(
      parsed.filter(
        (id): id is AchievementId =>
          typeof id === "string" && DEFINED_IDS.has(id as AchievementId),
      ),
    );
  } catch {
    return new Set();
  }
}

function saveToStorage(ids: Set<AchievementId>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
}

interface Toast {
  id: number;
  def: AchievementDef;
}

export function AchievementsProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState<Set<AchievementId>>(
    loadFromStorage,
  );
  const [toasts, setToasts] = useState<Toast[]>([]);
  const toastCounter = useRef(0);

  const mountedRef = useRef(false);
  const prevUnlockedRef = useRef<Set<AchievementId>>(new Set());

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true;
      prevUnlockedRef.current = new Set(unlocked);
      return;
    }

    unlocked.forEach((id) => {
      if (prevUnlockedRef.current.has(id)) return;
      const def = DEFS.find((d) => d.id === id)!;
      const tid = ++toastCounter.current;
      setToasts((t) => [...t, { id: tid, def }]);
      setTimeout(
        () => setToasts((t) => t.filter((x) => x.id !== tid)),
        4000,
      );
    });
    prevUnlockedRef.current = new Set(unlocked);
  }, [unlocked]);

  const unlock = useCallback((id: AchievementId) => {
    setUnlocked((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      saveToStorage(next);
      return next;
    });
  }, []);

  // Auto-unlock on mount
  useEffect(() => {
    const timer = window.setTimeout(() => {
      unlock("ONLINE");
    }, 0);

    return () => window.clearTimeout(timer);
  }, [unlock]);

  return (
    <AchievementsContext.Provider value={{ unlocked, unlock }}>
      {children}
      <ToastStack toasts={toasts} />
      <AchievementPanel unlocked={unlocked} />
    </AchievementsContext.Provider>
  );
}

function ToastStack({ toasts }: { toasts: Toast[] }) {
  const { t } = useTranslation("common");

  return (
    <div className="fixed bottom-20 right-4 z-[200] flex flex-col gap-2 items-end pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="bg-slate-900 border border-cyan-400/40 rounded-lg px-4 py-3 shadow-xl shadow-black/40 flex items-center gap-3 animate-achievement-in max-w-[320px]"
        >
          <img
            src={toast.def.imageSrc}
            alt=""
            className="h-12 w-12 rounded-md object-cover border border-cyan-400/20 bg-slate-950 flex-shrink-0"
          />
          <div>
            <p className="text-[10px] font-mono text-cyan-400/60 uppercase tracking-widest mb-0.5">
              {t("achievements.unlocked_toast")}
            </p>
            <p className="text-white font-mono text-sm font-bold leading-tight">
              {t(`achievements.items.${toast.def.id}.label`)}
            </p>
            <p className="text-slate-400 text-xs leading-tight">
              {t(`achievements.items.${toast.def.id}.description`)}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

function AchievementPanel({ unlocked }: { unlocked: Set<AchievementId> }) {
  const { t } = useTranslation("common");
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-4 left-4 z-[200] bg-slate-900/90 border border-slate-700 hover:border-cyan-400/50 rounded-lg px-3 py-2 flex items-center gap-2 transition-colors group"
        title="Achievements"
        aria-label={t("achievements.title")}
      >
        <span className="text-amber-400 font-mono leading-none">◆</span>
        <span className="text-xs font-mono text-slate-400 group-hover:text-cyan-400 transition-colors">
          {unlocked.size}/{DEFS.length}
        </span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={(e) => e.target === e.currentTarget && setOpen(false)}
        >
          <div className="bg-slate-950 border border-slate-800 rounded-lg p-6 w-full max-w-xl shadow-2xl">
            <div className="flex items-start justify-between mb-5">
              <div>
                <h3 className="text-white font-bold font-mono text-base tracking-widest uppercase">
                  {t("achievements.title")}
                </h3>
                <p className="text-slate-500 text-xs font-mono mt-0.5">
                  {t("achievements.progress", {
                    unlocked: unlocked.size,
                    total: DEFS.length,
                  })}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="text-slate-600 hover:text-white transition-colors text-lg leading-none mt-0.5"
              >
                ✕
              </button>
            </div>

            <div className="h-1.5 rounded-full bg-slate-900 overflow-hidden mb-5">
              <div
                className="h-full rounded-full bg-cyan-400 transition-all"
                style={{ width: `${(unlocked.size / DEFS.length) * 100}%` }}
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              {DEFS.map((def) => {
                const isUnlocked = unlocked.has(def.id);
                return (
                  <div
                    key={def.id}
                    className={`relative overflow-hidden rounded-lg border p-3 transition-colors ${
                      isUnlocked
                        ? "border-cyan-400/20 bg-cyan-400/5"
                        : "border-slate-800 bg-slate-900/40"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <img
                        src={def.imageSrc}
                        alt={t(`achievements.items.${def.id}.image_alt`)}
                        className={`h-16 w-16 rounded-md object-cover border bg-slate-950 flex-shrink-0 ${
                          isUnlocked
                            ? "border-cyan-400/30"
                            : "border-slate-800 grayscale opacity-35"
                        }`}
                      />
                      <div className="min-w-0 pt-0.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs font-mono leading-none ${
                              isUnlocked ? "text-amber-400" : "text-slate-700"
                            }`}
                          >
                            {isUnlocked ? def.icon : "○"}
                          </span>
                          <p
                            className={`text-xs font-mono font-bold ${
                              isUnlocked ? "text-white" : "text-slate-600"
                            }`}
                          >
                            {t(`achievements.items.${def.id}.label`)}
                          </p>
                        </div>
                        <p className="text-slate-500 text-xs leading-relaxed mt-2">
                          {isUnlocked
                            ? t(`achievements.items.${def.id}.description`)
                            : t("achievements.hidden_description")}
                        </p>
                      </div>
                    </div>
                    {isUnlocked ? (
                      <span className="absolute right-3 top-3 text-cyan-400 text-xs font-mono">
                        ✓
                      </span>
                    ) : (
                      <p
                        className="absolute right-3 top-3 text-[10px] font-mono uppercase tracking-widest text-slate-700"
                      >
                        {t("achievements.locked")}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAchievements() {
  const ctx = useContext(AchievementsContext);
  if (!ctx)
    throw new Error(
      "useAchievements must be used within AchievementsProvider",
    );
  return ctx;
}
