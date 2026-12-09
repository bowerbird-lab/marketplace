import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import { Book2 } from "reicon-react";
import { getAllPlugins, usePluginsCatalog, PLUGIN_CATEGORIES_CONFIG, type MarketplacePlugin } from "../data/plugins";
import { ArcadeMenuGrid } from "../components/arcade-menu-grid";
import { DesktopContext } from "../lib/desktop-context";
import { useI18n } from "../lib/i18n";

export const Route = createFileRoute("/category/$name")({
  component: CategoryPage,
});

export function CategoryPage() {
  const { name } = Route.useParams();
  const { t, locale } = useI18n();
  const { installedPlugins, installViaAPI, installViaProtocol } =
    React.useContext(DesktopContext);

  const decoded = decodeURIComponent(name || "all").trim();
  const lower = decoded.toLowerCase();

  const { plugins: catalog, categories } = usePluginsCatalog();
  const categoryItem =
    categories.find(
      (c) => c.id.toLowerCase() === lower || c.name.toLowerCase() === lower || c.enName.toLowerCase() === lower
    ) ??
    PLUGIN_CATEGORIES_CONFIG.find(
      (c) => c.id === lower || c.name.toLowerCase() === lower || c.enName.toLowerCase() === lower
    );

  const categoryParam = lower === "all" || lower === "全部" ? undefined : categoryItem ? categoryItem.id : lower;
  const categoryTitle =
    lower === "all" || lower === "全部"
      ? t("all")
      : categoryItem
      ? locale === "zh"
        ? categoryItem.name
        : categoryItem.enName
      : decoded;

  const plugins = React.useMemo(() => {
    return getAllPlugins({ category: categoryParam, catalog });
  }, [categoryParam, catalog]);

  const handleInstall = (plugin: MarketplacePlugin, e: React.MouseEvent) => {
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
    <div className="p-4 sm:p-6 md:p-8 lg:p-10 w-full space-y-8 sm:space-y-10 max-w-[1440px] mx-auto bg-background text-foreground transition-colors duration-200">
      {/* Top Header */}
      <div className="bg-card rounded-[32px] border-2 border-border p-5 sm:p-7 bg-halftone-green flex flex-wrap items-center justify-between gap-4 shadow-xs">
        <div className="flex items-center gap-4 min-w-0">
          <img
            src="/mascot/mascot-rocket.png"
            alt="Bowerbird Mascot"
            className="w-14 h-14 sm:w-16 sm:h-16 object-contain shrink-0 animate-mascot-float drop-shadow-md select-none"
          />
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-4xl font-extrabold text-foreground tracking-tight">
              {categoryTitle}
            </h1>
            <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
              共收录 {plugins.length} 款官方与社区高质量扩展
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

      {plugins.length === 0 ? (
        <div className="text-center py-20 bg-card rounded-[34px] border-2 border-border shadow-xs space-y-4">
          <img
            src="/mascot/mascot-peek.png"
            alt="Bowerbird Mascot"
            className="w-24 h-24 mx-auto object-contain animate-mascot-wiggle drop-shadow-md"
          />
          <h3 className="text-lg font-bold text-foreground">
            {t("category.emptyTitle")}
          </h3>
          <p className="text-xs text-muted-foreground max-w-sm mx-auto">
            {t("category.emptyDesc", { category: categoryTitle })}
          </p>
        </div>
      ) : (
        <ArcadeMenuGrid
          plugins={plugins}
          title={categoryTitle}
          subtitle={`共 ${plugins.length} 款扩展`}
          onInstall={handleInstall}
        />
      )}
    </div>
  );
}
