import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import { Book2 } from "reicon-react";
import { getAllPlugins, usePluginsCatalog, type MarketplacePlugin } from "../data/plugins";
import { AnimeLobbyHero } from "../components/anime-lobby-hero";
import { ArcadeMenuGrid } from "../components/arcade-menu-grid";
import { DesktopContext } from "../lib/desktop-context";
import { useI18n } from "../lib/i18n";

export const Route = createFileRoute("/")({
  component: AppsPage,
});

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
    <div className="p-4 sm:p-6 lg:p-8 max-w-[1440px] mx-auto w-full space-y-8 sm:space-y-10 bg-background text-foreground transition-colors duration-200">
      {/* Top Full-Bleed Anime Lobby Hero: Left Title + Bottom-Right Categories */}
      <AnimeLobbyHero
        categories={categories}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        totalPlugins={allPlugins.length}
      />

      {/* Empty State */}
      {visiblePlugins.length === 0 ? (
        <div className="bg-card rounded-[34px] p-10 md:p-14 comic-card text-center space-y-6">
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
            className="arcade-btn inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground text-sm font-semibold"
          >
            <Book2 className="w-4 h-4" />
            <span>{t("apps.recommendFirst")}</span>
          </Link>
        </div>
      ) : (
        <ArcadeMenuGrid
          plugins={visiblePlugins}
          title={`MAIN MENU · ${activeCategoryLabel}`}
          subtitle={`共 ${visiblePlugins.length} 款扩展`}
          onInstall={handleQuickInstall}
        />
      )}
    </div>
  );
}
