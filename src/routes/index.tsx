import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import { ArrowRight, Book2, Category2, InfoCircle } from "reicon-react";
import { usePluginsCatalog } from "../data/plugins";
import { getCategoryIcon } from "../components/plugin-icon";
import { useI18n } from "../lib/i18n";

export const Route = createFileRoute("/")({
  component: AppsPage,
});

const PANEL_GRADIENTS = [
  "from-emerald-500/90 via-green-600/85 to-teal-700/90",
  "from-lime-500/90 via-emerald-600/85 to-green-700/90",
  "from-teal-500/90 via-emerald-600/85 to-cyan-700/90",
  "from-amber-400/90 via-emerald-500/85 to-green-700/90",
] as const;

const CATEGORY_ART = [
  "/art/bird-hero.webp",
  "/art/bird-fly.webp",
  "/art/bird-magic.webp",
  "/art/leaf-mushroom.webp",
] as const;

export function AppsPage() {
  const { locale } = useI18n();
  const { categories } = usePluginsCatalog();
  const [hoveredCat, setHoveredCat] = React.useState<string | null>(null);

  const featuredCategories = categories.slice(0, 4);
  const dockCategories = categories;

  return (
    <div className="relative flex-1 w-full min-h-[calc(100vh-4rem)] overflow-hidden flex flex-col justify-between select-none">
      {/* Full-bleed painterly game lobby backdrop */}
      <img
        src="/art/lobby-bg.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45 dark:opacity-30 transition-opacity duration-500"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-emerald-50/80 via-background/55 to-lime-100/75 dark:from-[#06130b]/85 dark:via-[#07150d]/70 dark:to-[#0b2315]/85"
      />

      {/* Main full-screen stage: Left Mascot & Orb Buttons + Right Category Showcase */}
      <div className="relative z-10 flex-1 w-full px-4 sm:px-8 lg:px-12 pt-5 pb-4 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left column: Quick-action orbs + Floating Mascot */}
        <div className="lg:col-span-5 flex items-center gap-4 sm:gap-6 min-h-[300px] sm:min-h-[420px]">
          {/* Vertical circular quick-action buttons (like game lobby left dock) */}
          <div className="flex flex-col gap-4 z-20 shrink-0">
            <Link
              to="/category/$name"
              params={{ name: "all" }}
              className="game-orb-btn group flex flex-col items-center gap-1.5"
            >
              <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-b from-emerald-400 to-green-600 text-white shadow-lg shadow-emerald-600/30 ring-4 ring-white/80 dark:ring-emerald-950/80">
                <Category2 className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <span className="rounded-full bg-background/85 px-2.5 py-0.5 text-[11px] font-extrabold text-foreground shadow-sm backdrop-blur-sm">
                {locale === "zh" ? "小卖铺" : "Shop"}
              </span>
            </Link>

            <Link
              to="/docs"
              className="game-orb-btn group flex flex-col items-center gap-1.5"
            >
              <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-b from-teal-400 to-emerald-600 text-white shadow-lg shadow-teal-600/25 ring-4 ring-white/80 dark:ring-emerald-950/80">
                <Book2 className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <span className="rounded-full bg-background/85 px-2.5 py-0.5 text-[11px] font-extrabold text-foreground shadow-sm backdrop-blur-sm">
                {locale === "zh" ? "手册" : "Docs"}
              </span>
            </Link>

            <Link
              to="/about"
              className="game-orb-btn group flex flex-col items-center gap-1.5"
            >
              <span className="flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-gradient-to-b from-lime-400 to-green-600 text-white shadow-lg shadow-lime-600/25 ring-4 ring-white/80 dark:ring-emerald-950/80">
                <InfoCircle className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <span className="rounded-full bg-background/85 px-2.5 py-0.5 text-[11px] font-extrabold text-foreground shadow-sm backdrop-blur-sm">
                {locale === "zh" ? "关于" : "About"}
              </span>
            </Link>
          </div>

          {/* Center-left Mascot Stage (no card box) */}
          <div className="relative flex-1 flex flex-col items-center justify-center">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-emerald-500/15 px-4 py-1.5 text-xs font-extrabold tracking-wide text-emerald-800 dark:text-emerald-200 backdrop-blur-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {locale === "zh" ? "Bowerbird 园丁大厅 · 选择分类进店" : "Bowerbird Lobby · Pick a Category"}
            </div>

            <div className="relative flex items-center justify-center">
              {/* Glowing floor pedestal */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 h-10 w-52 sm:w-64 rounded-[100%] bg-emerald-500/25 blur-md"
              />
              <img
                src="/art/bird-hero.webp"
                alt="Bowerbird Mascot"
                className="animate-mascot-float relative z-10 h-52 w-52 sm:h-72 sm:w-72 object-contain drop-shadow-[0_22px_28px_rgba(16,85,42,0.32)]"
              />
              <img
                src="/art/leaf-mushroom.webp"
                alt=""
                aria-hidden="true"
                className="animate-mascot-wiggle absolute -bottom-2 -right-2 sm:right-2 z-20 h-16 w-16 sm:h-20 sm:w-20 object-contain drop-shadow-md"
              />
            </div>

            <div className="mt-4 text-center max-w-sm">
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-foreground drop-shadow-sm">
                {locale === "zh" ? "插件小卖铺索引" : "Plugin Kiosk Index"}
              </h1>
              <p className="mt-1 text-xs sm:text-sm font-medium text-muted-foreground">
                {locale === "zh"
                  ? "点击右侧任意分类招牌或下方快捷槽，进入二级小卖铺挑选扩展"
                  : "Pick any category signboard or dock slot to enter the cozy plugin kiosk"}
              </p>
            </div>
          </div>
        </div>

        {/* Right column: Full-bleed angled/collage Category Index Stage (no outer card container) */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            {featuredCategories.map((cat, idx) => {
              const Icon = getCategoryIcon(cat.icon);
              const label = locale === "zh" ? cat.name : cat.enName;
              const artSrc = CATEGORY_ART[idx % CATEGORY_ART.length];
              const grad = PANEL_GRADIENTS[idx % PANEL_GRADIENTS.length];
              const isHovered = hoveredCat === cat.id;

              return (
                <Link
                  key={cat.id}
                  to="/category/$name"
                  params={{ name: cat.id }}
                  onMouseEnter={() => setHoveredCat(cat.id)}
                  onMouseLeave={() => setHoveredCat(null)}
                  className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${grad} p-5 sm:p-6 min-h-[158px] sm:min-h-[188px] flex flex-col justify-between text-white shadow-xl shadow-emerald-950/20 transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.02]`}
                >
                  {/* Decorative illustration art */}
                  <img
                    src={artSrc}
                    alt=""
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-3 -bottom-3 h-32 w-32 sm:h-36 sm:w-36 object-contain opacity-90 transition-transform duration-300 ${
                      isHovered ? "scale-110 -rotate-3" : "scale-100"
                    }`}
                  />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-extrabold backdrop-blur-sm">
                      <Icon className="h-3.5 w-3.5" />
                      {cat.count} {locale === "zh" ? "款" : "items"}
                    </span>
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/25 backdrop-blur-sm transition-transform duration-200 group-hover:translate-x-1">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="relative z-10 pr-24">
                    <div className="text-xl sm:text-2xl font-black tracking-tight drop-shadow-sm">
                      {label}
                    </div>
                    <div className="mt-1 text-xs font-bold text-white/85">
                      {locale === "zh" ? "进入小卖铺 →" : "Enter Kiosk →"}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Equipment-Style Category Dock (all dynamic categories -> /category/$name) */}
      <div className="relative z-20 w-full px-4 sm:px-8 lg:px-12 pb-5 pt-2">
        <div className="w-full flex items-center gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar py-2">
          {dockCategories.map((cat) => {
            const Icon = getCategoryIcon(cat.icon);
            const label = locale === "zh" ? cat.name : cat.enName;
            return (
              <Link
                key={cat.id}
                to="/category/$name"
                params={{ name: cat.id }}
                className="game-orb-btn shrink-0 flex items-center gap-2.5 rounded-2xl bg-background/85 dark:bg-[#0e2618]/85 px-4 py-2.5 shadow-md backdrop-blur-md hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="text-left leading-tight">
                  <div className="text-xs sm:text-sm font-extrabold whitespace-nowrap">{label}</div>
                  <div className="text-[10px] font-bold opacity-70">{cat.count}</div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
