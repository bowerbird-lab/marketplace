import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Book2, Search } from "reicon-react";
import type { PluginCategoryItem } from "../data/plugins";
import { getCategoryIcon } from "./plugin-icon";
import { AppIconMark } from "./logo";
import { DesktopContext } from "../lib/desktop-context";
import { useI18n } from "../lib/i18n";

interface Props {
  categories: PluginCategoryItem[];
  activeCategory: string;
  onSelectCategory: (categoryId: string) => void;
  totalPlugins: number;
}

const PANEL_THEMES = [
  {
    span: "sm:col-span-7",
    mascot: "/mascot/mascot-jump.png",
    bg: "from-emerald-400 via-green-500 to-emerald-700",
    pill: "bg-lime-300 text-emerald-950",
    tilt: "-rotate-[0.5deg]",
  },
  {
    span: "sm:col-span-5",
    mascot: "/mascot/mascot-rocket.png",
    bg: "from-lime-400 via-emerald-500 to-teal-700",
    pill: "bg-amber-300 text-emerald-950",
    tilt: "rotate-[0.5deg]",
  },
  {
    span: "sm:col-span-5",
    mascot: "/mascot/mascot-sparkle.png",
    bg: "from-teal-400 via-emerald-600 to-emerald-800",
    pill: "bg-white text-emerald-950",
    tilt: "rotate-[0.5deg]",
  },
  {
    span: "sm:col-span-7",
    mascot: "/mascot/mascot-peek.png",
    bg: "from-green-500 via-emerald-700 to-emerald-950",
    pill: "bg-lime-300 text-emerald-950",
    tilt: "-rotate-[0.5deg]",
  },
] as const;

/**
 * Full-bleed anime lobby header inspired by the reference composition:
 * - Page title, mascot silhouette watermark & search on the LEFT
 * - Status & SDK Docs pill on TOP-RIGHT
 * - 4-panel comic category stage + extra category pills in the BOTTOM-RIGHT
 */
export function AnimeLobbyHero({
  categories,
  activeCategory,
  onSelectCategory,
  totalPlugins,
}: Props) {
  const { t, locale } = useI18n();
  const { connected } = React.useContext(DesktopContext);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = React.useState("");

  const topCategories = categories.slice(0, 4);
  const extraCategories = categories.slice(4);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate({ to: "/search", search: { q: searchTerm.trim() } });
    }
  };

  return (
    <section className="relative rounded-[36px] comic-card bg-gradient-to-br from-emerald-500 via-green-600 to-teal-800 p-5 sm:p-8 lg:p-10 min-h-[430px] lg:min-h-[480px] flex flex-col justify-between overflow-visible">
      {/* Clipped Background Artwork (Silhouette Watermark + Speed Glow, No Checkerboard) */}
      <div
        className="absolute inset-0 rounded-[33px] overflow-hidden pointer-events-none select-none"
        aria-hidden="true"
      >
        <img
          src="/mascot/mascot-jump.png"
          alt=""
          className="absolute -left-10 -bottom-10 w-80 h-80 sm:w-[420px] sm:h-[420px] object-contain opacity-15 mix-blend-luminosity scale-110"
        />
        <div className="absolute -left-20 -top-20 w-80 h-80 rounded-full bg-lime-300/25 blur-3xl" />
        <div className="absolute right-10 bottom-0 w-96 h-96 rounded-full bg-emerald-300/20 blur-3xl" />
      </div>

      {/* Top Row: Title on LEFT + Status/Docs on RIGHT */}
      <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
        {/* LEFT: Page Title & Search */}
        <div className="space-y-4 max-w-xl">
          <div className="flex items-center gap-3.5">
            <AppIconMark size="lg" className="ring-2 ring-lime-300/70 shadow-lg" />
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-950/80 text-lime-300 text-[10px] font-black tracking-widest uppercase mb-1">
                <span>BOWERBIRD STORE</span>
                <span>•</span>
                <span>{totalPlugins} PLUGINS</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-none drop-shadow-[0_3px_0_rgba(5,46,22,0.85)]">
                {t("apps.title")}
              </h1>
            </div>
          </div>

          <p className="text-xs sm:text-sm font-semibold text-emerald-50/95 max-w-md drop-shadow-xs">
            {t("apps.subtitle")}
          </p>

          {/* Compact Anime Search Pill on Left */}
          <form onSubmit={handleSearch} className="relative max-w-sm">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-emerald-800" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t("sidebar.searchPlaceholder")}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/95 text-emerald-950 placeholder-emerald-700/70 text-xs sm:text-sm font-semibold border-2 border-emerald-950 shadow-[3px_3px_0_0_#052e16] focus:outline-none focus:ring-2 focus:ring-lime-300 transition"
            />
          </form>
        </div>

        {/* TOP-RIGHT: Connection Badge & SDK Docs */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-emerald-950/85 text-white text-xs font-bold border-2 border-lime-300/40 backdrop-blur-xs">
            <span
              className={`w-2.5 h-2.5 rounded-full ${
                connected ? "bg-lime-400 animate-pulse" : "bg-amber-400"
              }`}
            />
            <span>{connected ? "客户端已连接" : "客户端离线"}</span>
          </div>

          <Link
            to="/docs"
            className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-lime-300 text-emerald-950 text-xs font-black border-2 border-emerald-950 cursor-pointer"
          >
            <Book2 className="w-3.5 h-3.5" />
            <span>{t("docs")}</span>
          </Link>
        </div>
      </div>

      {/* BOTTOM-RIGHT: 4-Panel Comic Category Stage + Extra Category Pills */}
      <div className="relative z-20 mt-8 lg:mt-4 lg:ml-auto lg:w-[66%] xl:w-[62%] space-y-3">
        <div className="flex items-center justify-end gap-2">
          <span className="px-3 py-1 rounded-full bg-emerald-950 text-lime-300 text-[11px] font-black tracking-wider uppercase -rotate-1 shadow-sm">
            SELECT CATEGORY · 插件分类
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
          {topCategories.map((cat, idx) => {
            const theme = PANEL_THEMES[idx % PANEL_THEMES.length];
            const Icon = getCategoryIcon(cat.icon);
            const isSelected = activeCategory === cat.id;
            const label = locale === "zh" ? cat.name : cat.enName;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`${theme.span} ${theme.tilt} group relative min-h-[108px] sm:min-h-[118px] rounded-[24px] comic-card bg-gradient-to-br ${theme.bg} p-4 text-left flex flex-col justify-between overflow-visible cursor-pointer ${
                  isSelected ? "ring-4 ring-lime-300 comic-card-active" : ""
                }`}
              >
                {/* Popping Mascot Sticker */}
                <img
                  src={theme.mascot}
                  alt={label}
                  className="w-20 h-20 sm:w-24 sm:h-24 object-contain absolute -top-5 -right-1 z-20 pointer-events-none select-none drop-shadow-[0_8px_12px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-6"
                  loading="eager"
                />

                {/* Top Sticker Pill */}
                <div className="relative z-10 flex items-center gap-1.5 pr-16">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-black shadow-xs ${theme.pill}`}
                  >
                    <span>GO!</span>
                    <ArrowRight className="w-2.5 h-2.5" />
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-950/75 text-white">
                    {cat.count}
                  </span>
                </div>

                {/* Bottom Category Name */}
                <div className="relative z-10 flex items-center gap-2 pr-16 pt-2">
                  <span className="w-7 h-7 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white border border-white/25 shrink-0">
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-base sm:text-lg font-black text-white truncate drop-shadow-xs">
                    {label}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Remaining Dynamic Categories in Bottom-Right */}
        {extraCategories.length > 0 && (
          <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
            {extraCategories.map((cat) => {
              const Icon = getCategoryIcon(cat.icon);
              const isSelected = activeCategory === cat.id;
              const label = locale === "zh" ? cat.name : cat.enName;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={`spring-hover inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold border-2 border-emerald-950 shadow-[3px_3px_0_0_#052e16] cursor-pointer ${
                    isSelected
                      ? "bg-lime-300 text-emerald-950"
                      : "bg-white/95 text-emerald-950 hover:bg-lime-200"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                  <span className="text-[10px] font-mono opacity-75">{cat.count}</span>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
