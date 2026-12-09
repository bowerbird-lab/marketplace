import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import { Book2 } from "reicon-react";
import { getAllPlugins, usePluginsCatalog, type MarketplacePlugin } from "../data/plugins";
import { ArcadeHeroStage } from "../components/arcade-hero-stage";
import { ArcadeMenuGrid } from "../components/arcade-menu-grid";
import { getCategoryIcon } from "../components/plugin-icon";
import { DesktopContext } from "../lib/desktop-context";
import { useI18n } from "../lib/i18n";

export const Route = createFileRoute("/")({
  component: AppsPage,
});

function formatLocalizedDate(date: Date, locale: string): string {
  try {
    return date.toLocaleDateString(locale === "zh" ? "zh-CN" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return date.toDateString();
  }
}

export function AppsPage() {
  const { t, locale } = useI18n();
  const { plugins: catalogPlugins, categories } = usePluginsCatalog();
  const { installedPlugins, installViaAPI, installViaProtocol } =
    React.useContext(DesktopContext);

  const allPlugins = catalogPlugins && catalogPlugins.length > 0 ? catalogPlugins : getAllPlugins();

  const stageSpotlight = React.useMemo(() => {
    const featured = allPlugins.filter((p) => p.featured);
    const rest = allPlugins.filter((p) => !p.featured);
    return [...featured, ...rest].slice(0, 4);
  }, [allPlugins]);

  const dateString = React.useMemo(() => formatLocalizedDate(new Date(), locale), [locale]);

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
    <div className="p-4 sm:p-6 lg:p-8 w-full space-y-8 sm:space-y-10 bg-background text-foreground transition-colors duration-200">
      {/* Header + Quick Category Stage Bar */}
      <div className="bg-card rounded-[32px] border-2 border-border p-5 sm:p-7 bg-halftone-green relative overflow-hidden shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
          <div className="flex items-center gap-4 min-w-0">
            <img
              src="/mascot/mascot-sparkle.png"
              alt="Bowerbird Mascot"
              className="w-16 h-16 sm:w-20 sm:h-20 object-contain shrink-0 animate-mascot-wiggle drop-shadow-md select-none"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-extrabold tracking-widest text-primary uppercase">
                {dateString}
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight mt-0.5">
                {t("apps.title")}
              </h1>
              <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                {t("apps.subtitle")}
              </p>
            </div>
          </div>

          <Link
            to="/docs"
            className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-extrabold cursor-pointer"
          >
            <Book2 className="w-3.5 h-3.5" />
            <span>{t("docs")}</span>
          </Link>
        </div>

        {/* Dynamic Category Stage Pills */}
        {categories.length > 0 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-5 mt-5 border-t border-border/60 relative z-10">
            {categories.map((cat) => {
              const CatIcon = getCategoryIcon(cat.icon);
              const label = locale === "zh" ? cat.name : cat.enName;
              return (
                <Link
                  key={cat.id}
                  to="/category/$name"
                  params={{ name: cat.id }}
                  className="spring-hover shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-background/90 hover:bg-primary hover:text-primary-foreground border border-border text-xs font-bold text-foreground shadow-2xs cursor-pointer"
                >
                  <CatIcon className="w-3.5 h-3.5" />
                  <span>{label}</span>
                  <span className="text-[10px] font-mono opacity-75">
                    {cat.count}
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Empty State */}
      {allPlugins.length === 0 ? (
        <div className="bg-card rounded-[34px] p-10 md:p-14 border-2 border-border text-center space-y-6 shadow-xs">
          <img
            src="/mascot/mascot-peek.png"
            alt="Bowerbird Mascot"
            className="w-24 h-24 mx-auto object-contain animate-mascot-float drop-shadow-md"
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
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary-hover active:scale-[0.98] transition-all shadow-xs"
          >
            <Book2 className="w-4 h-4" />
            <span>{t("apps.recommendFirst")}</span>
          </Link>
        </div>
      ) : (
        <div className="space-y-10 sm:space-y-12">
          {/* Section 1: Image 1 Layout — 4-Panel Comic Bento Hero Stage */}
          <ArcadeHeroStage plugins={stageSpotlight} />

          {/* Section 2: Image 2 Layout — Multi-Item Skewed Arcade Menu + Info Bar */}
          <ArcadeMenuGrid
            plugins={allPlugins}
            title="MAIN MENU · 插件图鉴"
            subtitle={`共 ${allPlugins.length} 款官方与社区扩展`}
            onInstall={handleQuickInstall}
          />
        </div>
      )}
    </div>
  );
}
