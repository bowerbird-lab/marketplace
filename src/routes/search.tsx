import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import * as React from "react";
import { Search as SearchIcon, X, ArrowLeft, Check, Download } from "reicon-react";
import { searchPlugins, usePluginsCatalog, type MarketplacePlugin } from "../data/plugins";
import { getPluginIcon } from "../components/plugin-icon";
import { DesktopContext } from "../lib/desktop-context";
import { useI18n } from "../lib/i18n";

interface SearchSearchParams {
  q?: string;
}

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>): SearchSearchParams => {
    return {
      q: (search.q as string) || "",
    };
  },
  component: SearchPage,
});

export function SearchPage() {
  const { q } = Route.useSearch();
  const { t, locale } = useI18n();
  const navigate = useNavigate();
  const { installedPlugins, installViaAPI, installViaProtocol } =
    React.useContext(DesktopContext);

  const [inputVal, setInputVal] = React.useState(q || "");
  const [installingId, setInstallingId] = React.useState<string | null>(null);

  React.useEffect(() => {
    setInputVal(q || "");
  }, [q]);

  const { plugins: catalog } = usePluginsCatalog();
  const query = (q || "").trim();
  const plugins = React.useMemo(() => {
    return searchPlugins(query, undefined, catalog);
  }, [query, catalog]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({
      to: "/search",
      search: { q: inputVal.trim() },
    });
  };

  const handleQuickInstall = async (plugin: MarketplacePlugin, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (plugin.builtin || installedPlugins.has(plugin.id)) return;
    setInstallingId(plugin.id);
    try {
      const ok = installViaAPI ? await installViaAPI(plugin) : false;
      if (!ok) {
        installViaProtocol(plugin);
      }
    } finally {
      setTimeout(() => setInstallingId(null), 900);
    }
  };

  return (
    <div className="kiosk-shelf-wall w-full min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Top kiosk header */}
      <div className="kiosk-awning h-14 w-full flex items-center justify-between px-4 sm:px-8 lg:px-12">
        <Link
          to="/"
          className="arcade-btn inline-flex items-center gap-1.5 rounded-full bg-white/95 dark:bg-[#0d2416]/95 px-3.5 py-1.5 text-xs sm:text-sm font-extrabold text-emerald-800 dark:text-emerald-200 shadow-md"
        >
          <ArrowLeft className="h-4 w-4" />
          {locale === "zh" ? "返回大厅" : "Lobby"}
        </Link>
        <span className="rounded-full bg-emerald-950/75 text-white px-4 py-1 text-xs sm:text-sm font-black">
          {query ? t("searchPage.resultsFor", { query }) : t("all")} ({plugins.length})
        </span>
      </div>

      <div className="w-full px-6 sm:px-12 lg:px-16 py-8 space-y-8 flex-1">
        {/* Search Input Bar */}
        <form onSubmit={handleSearch} className="relative max-w-2xl">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="w-full pl-11 pr-11 py-3.5 bg-background/90 rounded-full text-sm text-foreground placeholder-muted-foreground shadow-md focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          {inputVal && (
            <button
              type="button"
              onClick={() => {
                setInputVal("");
                navigate({ to: "/search", search: { q: "" } });
              }}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>

        {/* Results on open shelves (no card containers) */}
        {plugins.length > 0 ? (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 items-end">
              {plugins.map((plugin) => {
                const Icon = getPluginIcon(plugin.iconName);
                const isInstalled = installedPlugins.has(plugin.id);
                const isInstalling = installingId === plugin.id;
                return (
                  <div
                    key={plugin.id}
                    className="group flex flex-col items-center text-center pb-3 transition-transform duration-200 hover:-translate-y-1.5"
                  >
                    <Link
                      to="/plugins/$pluginId"
                      params={{ pluginId: plugin.id }}
                      className="flex flex-col items-center w-full"
                    >
                      <div className="relative h-24 w-28 sm:h-28 sm:w-32 flex items-center justify-center overflow-hidden rounded-2xl bg-white/85 dark:bg-[#112c1c]/85 shadow-md transition-transform duration-300 group-hover:scale-105">
                        {plugin.coverUrl ? (
                          <img
                            src={plugin.coverUrl}
                            alt={plugin.name}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        ) : (
                          <Icon className="h-10 w-10 text-emerald-600 dark:text-emerald-300" />
                        )}
                      </div>
                      <h3 className="mt-2.5 text-xs sm:text-sm font-black text-foreground line-clamp-1 group-hover:text-primary">
                        {plugin.name}
                      </h3>
                      <p className="mt-0.5 text-[11px] text-muted-foreground line-clamp-1">
                        v{plugin.version} · {plugin.author}
                      </p>
                    </Link>

                    <div className="mt-2">
                      {plugin.builtin ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
                          <Check className="h-3 w-3" />
                          {t("builtinCore")}
                        </span>
                      ) : isInstalled ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-[11px] font-extrabold text-emerald-700 dark:text-emerald-300">
                          <Check className="h-3 w-3" />
                          {t("installed")}
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => handleQuickInstall(plugin, e)}
                          className="arcade-btn inline-flex items-center gap-1 rounded-full bg-primary px-3.5 py-1 text-[11px] font-extrabold text-primary-foreground cursor-pointer"
                        >
                          <Download className="h-3 w-3" />
                          {isInstalling ? t("installing") : t("install")}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="kiosk-wood-plank h-3.5 w-full rounded-full" />
          </div>
        ) : (
          <div className="text-center py-20 space-y-4">
            <img
              src="/art/leaf-mushroom.webp"
              alt="Bowerbird Mascot"
              className="w-24 h-24 mx-auto object-contain animate-mascot-wiggle drop-shadow-md"
            />
            <p className="text-base font-extrabold text-foreground">
              {locale === "zh" ? "货架上暂时没有找到匹配的插件" : "No matching plugins found"}
            </p>
            <Link
              to="/category/$name"
              params={{ name: "all" }}
              className="arcade-btn inline-flex items-center gap-1.5 rounded-full bg-primary px-5 py-2 text-xs font-extrabold text-primary-foreground"
            >
              {locale === "zh" ? "逛逛小卖铺全部商品" : "Browse All in Kiosk"}
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
