import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import { ArrowRight, Book2 } from "reicon-react";
import { getAllPlugins, usePluginsCatalog, type MarketplacePlugin } from "../data/plugins";
import { ArcadeMenuGrid } from "../components/arcade-menu-grid";
import { getCategoryIcon } from "../components/plugin-icon";
import { DesktopContext } from "../lib/desktop-context";
import { useI18n } from "../lib/i18n";

export const Route = createFileRoute("/")({
  component: AppsPage,
});

const CATEGORY_ART = [
  "/art/bird-hero.webp",
  "/art/bird-fly.webp",
  "/art/bird-magic.webp",
  "/art/leaf-mushroom.webp",
] as const;

export function AppsPage() {
  const { t, locale } = useI18n();
  const { plugins: catalogPlugins, categories } = usePluginsCatalog();
  const { installedPlugins, installViaAPI, installViaProtocol } =
    React.useContext(DesktopContext);
  const [activeCategory, setActiveCategory] = React.useState<string>("all");

  const allPlugins = catalogPlugins && catalogPlugins.length > 0 ? catalogPlugins : getAllPlugins();

  const visiblePlugins = React.useMemo(() => {
    if (activeCategory === "all") return allPlugins;
    return getAllPlugins({ category: activeCategory, catalog: allPlugins });
  }, [activeCategory, allPlugins]);

  const activeCategoryMeta = categories.find((c) => c.id === activeCategory);
  const activeCategoryLabel = activeCategoryMeta
    ? locale === "zh"
      ? activeCategoryMeta.name
      : activeCategoryMeta.enName
    : t("all");

  const topCategories = categories.slice(0, 4);
  const extraCategories = categories.slice(4);

  const handleQuickInstall = (plugin: MarketplacePlugin, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (installedPlugins.has(plugin.id)) return;
    if (installViaAPI) {
      void installViaAPI(plugin);
    } else {
      installViaProtocol(plugin);
    }
  };

  return (
    <div className="w-full min-h-[calc(100vh-4.5rem)] px-3 sm:px-6 pb-10 space-y-8 max-w-[1520px] mx-auto">
      {/* Full-Screen Storybook Game Lobby Hero */}
      <section className="relative rounded-[36px] overflow-hidden shadow-[0_24px_60px_-20px_rgba(16,85,42,0.35)] min-h-[460px] lg:min-h-[520px] flex flex-col justify-between p-6 sm:p-10">
        {/* Sunlit Forest Canopy Background */}
        <img
          src="/art/lobby-bg.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-emerald-950/75 via-emerald-900/45 to-emerald-950/55 pointer-events-none"
          aria-hidden="true"
        />

        {/* Top Row: Left Illustrated Title + Characters */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lime-300/95 text-emerald-950 text-xs font-black tracking-wide shadow-sm">
              <span>BOWERBIRD WORLD</span>
              <span>•</span>
              <span>{allPlugins.length} PLUGINS</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.08] drop-shadow-md">
              {t("apps.title")}
            </h1>

            <p className="text-sm sm:text-base text-emerald-50/95 max-w-lg leading-relaxed font-medium">
              {t("apps.subtitle")}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#plugin-world"
                className="arcade-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-lime-300 text-emerald-950 text-sm font-black cursor-pointer"
              >
                <span>开始探索</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                to="/about"
                className="spring-hover inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-md text-sm font-bold border border-white/25 cursor-pointer"
              >
                <span>认识小鸟伙伴</span>
              </Link>
            </div>
          </div>

          {/* Right: Floating Painterly Mascot Trio */}
          <div className="lg:col-span-6 relative flex items-center justify-center min-h-[210px] sm:min-h-[260px]">
            <img
              src="/art/bird-hero.webp"
              alt="Bowerbird Explorer"
              className="w-44 h-44 sm:w-56 sm:h-56 object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.35)] animate-mascot-float z-20"
            />
            <img
              src="/art/bird-fly.webp"
              alt="Bowerbird Glider"
              className="w-28 h-28 sm:w-36 sm:h-36 object-contain drop-shadow-xl animate-mascot-wiggle -ml-6 -mt-20 z-10"
            />
            <img
              src="/art/leaf-mushroom.webp"
              alt="Forest Mushroom Buddy"
              className="w-24 h-24 sm:w-28 sm:h-28 object-contain drop-shadow-xl animate-mascot-float -ml-4 mt-24 z-30"
            />
          </div>
        </div>

        {/* Bottom-Right: Illustrated Category Stage */}
        <div className="relative z-20 mt-6 lg:ml-auto lg:w-[68%] space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {topCategories.map((cat, idx) => {
              const Icon = getCategoryIcon(cat.icon);
              const isSelected = activeCategory === cat.id;
              const label = locale === "zh" ? cat.name : cat.enName;
              const art = CATEGORY_ART[idx % CATEGORY_ART.length];

              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`group spring-hover relative rounded-[24px] p-3.5 text-left backdrop-blur-md border transition-all cursor-pointer overflow-visible ${
                    isSelected
                      ? "bg-lime-300 text-emerald-950 border-white shadow-lg"
                      : "bg-white/18 hover:bg-white/28 text-white border-white/25"
                  }`}
                >
                  <img
                    src={art}
                    alt={label}
                    className="w-12 h-12 object-contain absolute -top-5 right-2 pointer-events-none select-none drop-shadow-md group-hover:scale-115 transition-transform"
                  />
                  <div className="flex items-center gap-1.5 mb-2">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="text-[10px] font-mono font-bold opacity-80">
                      {cat.count}
                    </span>
                  </div>
                  <div className="font-extrabold text-xs sm:text-sm truncate pr-6">
                    {label}
                  </div>
                </button>
              );
            })}
          </div>

          {extraCategories.length > 0 && (
            <div className="flex flex-wrap items-center justify-end gap-2">
              {extraCategories.map((cat) => {
                const Icon = getCategoryIcon(cat.icon);
                const isSelected = activeCategory === cat.id;
                const label = locale === "zh" ? cat.name : cat.enName;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCategory(cat.id)}
                    className={`spring-hover inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold backdrop-blur-md border cursor-pointer ${
                      isSelected
                        ? "bg-lime-300 text-emerald-950 border-white"
                        : "bg-white/15 hover:bg-white/25 text-white border-white/25"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                    <span className="text-[10px] font-mono opacity-80">{cat.count}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Plugin World Grid */}
      <div id="plugin-world">
        {visiblePlugins.length === 0 ? (
          <div className="bg-card rounded-[34px] p-10 md:p-14 story-card text-center space-y-6">
            <img
              src="/art/bird-magic.webp"
              alt="Bowerbird Mascot"
              className="w-28 h-28 mx-auto object-contain animate-mascot-float drop-shadow-md"
            />
            <div className="space-y-2 max-w-lg mx-auto">
              <h2 className="text-2xl font-extrabold text-foreground">
                {t("apps.emptyTitle")}
              </h2>
              <p className="text-sm text-muted-foreground">
                {t("apps.emptyDesc")}
              </p>
            </div>
            <Link
              to="/docs"
              className="arcade-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold"
            >
              <Book2 className="w-4 h-4" />
              <span>{t("apps.recommendFirst")}</span>
            </Link>
          </div>
        ) : (
          <ArcadeMenuGrid
            plugins={visiblePlugins}
            title={`PLUGIN WORLD · ${activeCategoryLabel}`}
            subtitle={`共 ${visiblePlugins.length} 款扩展`}
            onInstall={handleQuickInstall}
          />
        )}
      </div>
    </div>
  );
}
