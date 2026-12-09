import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import { ArrowLeft, Check, Download } from "reicon-react";
import {
  getAllPlugins,
  usePluginsCatalog,
  PLUGIN_CATEGORIES_CONFIG,
  type MarketplacePlugin,
} from "../data/plugins";
import { getCategoryIcon, getPluginIcon } from "../components/plugin-icon";
import { DesktopContext } from "../lib/desktop-context";
import { useI18n } from "../lib/i18n";

export const Route = createFileRoute("/category/$name")({
  component: CategoryPage,
});

function chunkPlugins(items: MarketplacePlugin[], size: number): MarketplacePlugin[][] {
  const rows: MarketplacePlugin[][] = [];
  for (let i = 0; i < items.length; i += size) {
    rows.push(items.slice(i, i + size));
  }
  return rows;
}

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
      (c) =>
        c.id.toLowerCase() === lower ||
        c.name.toLowerCase() === lower ||
        c.enName.toLowerCase() === lower
    ) ??
    PLUGIN_CATEGORIES_CONFIG.find(
      (c) =>
        c.id === lower ||
        c.name.toLowerCase() === lower ||
        c.enName.toLowerCase() === lower
    );

  const categoryParam =
    lower === "all" || lower === "全部" ? undefined : categoryItem ? categoryItem.id : lower;
  const categoryTitle =
    lower === "all" || lower === "全部"
      ? t("all")
      : categoryItem
        ? locale === "zh"
          ? categoryItem.name
          : categoryItem.enName
        : decoded;

  const plugins = getAllPlugins({ category: categoryParam, catalog });
  const shelfRows = React.useMemo(() => chunkPlugins(plugins, 4), [plugins]);
  const [installingId, setInstallingId] = React.useState<string | null>(null);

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
    <div className="kiosk-shelf-wall relative flex-1 w-full min-h-[calc(100vh-4rem)] flex flex-col overflow-x-hidden">
      {/* Full-width striped green & cream kiosk awning */}
      <header className="relative z-20 w-full shrink-0">
        <div className="kiosk-awning h-14 sm:h-16 w-full flex items-center justify-between px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="arcade-btn inline-flex items-center gap-1.5 rounded-full bg-white/95 dark:bg-[#0d2416]/95 px-3.5 py-1.5 text-xs sm:text-sm font-extrabold text-emerald-800 dark:text-emerald-200 shadow-md"
            >
              <ArrowLeft className="h-4 w-4" />
              {locale === "zh" ? "返回大厅" : "Lobby"}
            </Link>
            <div className="rounded-full bg-emerald-950/75 text-white px-4 py-1 text-xs sm:text-sm font-black tracking-wide backdrop-blur-sm shadow-sm">
              {locale === "zh" ? `园丁小卖铺 · ${categoryTitle}` : `Bowerbird Kiosk · ${categoryTitle}`}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-white/95 dark:bg-[#0d2416]/95 px-3.5 py-1 text-xs font-extrabold text-emerald-700 dark:text-emerald-300 shadow-sm">
              {plugins.length} {locale === "zh" ? "件在售" : "in stock"}
            </span>
          </div>
        </div>
        {/* Scalloped awning valance */}
        <div
          aria-hidden="true"
          className="kiosk-awning-scallop h-4 w-full text-emerald-600/25 dark:text-emerald-950/50"
        />
      </header>

      {/* Full-screen Shop Interior: Left Shopkeeper Counter + Right Display Shelves */}
      <div className="relative z-10 flex-1 w-full px-4 sm:px-8 lg:px-12 pt-4 pb-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
        {/* Left: Shopkeeper Mascot + Speech Bubble + Wooden Counter */}
        <aside className="lg:col-span-4 flex flex-col justify-end h-full">
          <div className="relative flex flex-col items-center lg:items-start">
            {/* Speech bubble */}
            <div className="kiosk-bubble rounded-3xl px-5 py-3.5 max-w-xs mb-3 lg:ml-6">
              <p className="text-xs sm:text-sm font-extrabold text-foreground leading-relaxed">
                {locale === "zh"
                  ? `今天天气真不错！欢迎来到「${categoryTitle}」货架，想要安装点什么？`
                  : `Lovely day! Welcome to the ${categoryTitle} shelf — what can I pack for you?`}
              </p>
            </div>

            {/* Shopkeeper Mascot */}
            <div className="relative flex items-end justify-center w-full lg:justify-start lg:pl-4">
              <img
                src="/art/bird-magic.webp"
                alt="Bowerbird Shopkeeper"
                className="animate-mascot-float relative z-10 h-44 w-44 sm:h-56 sm:w-56 object-contain drop-shadow-[0_18px_24px_rgba(16,85,42,0.28)]"
              />
              <img
                src="/art/leaf-mushroom.webp"
                alt=""
                aria-hidden="true"
                className="animate-mascot-wiggle relative z-10 -ml-6 mb-2 h-16 w-16 object-contain"
              />
            </div>

            {/* Warm wooden shop counter */}
            <div className="w-full">
              <div className="kiosk-wood-plank h-5 w-full rounded-t-xl" />
              <div className="w-full bg-gradient-to-b from-[#b98349] to-[#986632] dark:from-[#4f331b] dark:to-[#392311] px-5 py-4 rounded-b-2xl shadow-lg flex items-center justify-between text-amber-50">
                <div>
                  <div className="text-xs font-black uppercase tracking-wider opacity-85">
                    BOWERBIRD SHOP
                  </div>
                  <div className="text-sm font-extrabold">
                    {locale === "zh" ? "全部开源 · 一键直装" : "Open Source · 1-Click Install"}
                  </div>
                </div>
                <span className="rounded-xl bg-emerald-950/60 px-3 py-1.5 text-xs font-black text-emerald-200">
                  {locale === "zh" ? "营业中" : "OPEN"}
                </span>
              </div>
            </div>
          </div>
        </aside>

        {/* Right: Hanging Category Signboards + Wooden Shelves */}
        <section className="lg:col-span-8 flex flex-col justify-start h-full gap-5">
          {/* Hanging wooden/painted category tabs */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {categories.map((cat) => {
              const Icon = getCategoryIcon(cat.icon);
              const isActive =
                (cat.id === "all" && !categoryParam) ||
                cat.id.toLowerCase() === (categoryParam ?? "").toLowerCase();
              const label = locale === "zh" ? cat.name : cat.enName;
              return (
                <Link
                  key={cat.id}
                  to="/category/$name"
                  params={{ name: cat.id }}
                  className={`shrink-0 inline-flex items-center gap-2 rounded-2xl px-4 py-2 text-xs sm:text-sm font-extrabold transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-md scale-[1.03]"
                      : "bg-background/75 dark:bg-[#10291b]/80 text-foreground hover:bg-background"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                  <span className="opacity-70 text-[11px]">{cat.count}</span>
                </Link>
              );
            })}
          </div>

          {/* Display Shelves */}
          {plugins.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
              <img
                src="/art/bird-fly.webp"
                alt=""
                className="h-32 w-32 object-contain animate-mascot-float opacity-90"
              />
              <p className="mt-3 text-base font-extrabold text-foreground">
                {locale === "zh" ? "这个货架暂时空空的~" : "This shelf is empty right now~"}
              </p>
              <Link
                to="/category/$name"
                params={{ name: "all" }}
                className="arcade-btn mt-4 rounded-full bg-primary px-5 py-2 text-xs font-extrabold text-primary-foreground"
              >
                {locale === "zh" ? "逛逛全部商品" : "Browse All"}
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-7">
              {shelfRows.map((row, rowIdx) => (
                <div key={rowIdx} className="flex flex-col">
                  {/* Items standing directly on the shelf (no boxed card containers) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 px-2 sm:px-4 items-end">
                    {row.map((plugin) => {
                      const Icon = getPluginIcon(plugin.iconName);
                      const isInstalled = installedPlugins.has(plugin.id);
                      const isInstalling = installingId === plugin.id;

                      return (
                        <div
                          key={plugin.id}
                          className="group relative flex flex-col items-center text-center pt-2 pb-3 transition-transform duration-200 hover:-translate-y-1.5"
                        >
                          <Link
                            to="/plugins/$pluginId"
                            params={{ pluginId: plugin.id }}
                            className="flex flex-col items-center w-full"
                          >
                            {/* Shelf item graphic: cover thumbnail or crisp icon badge */}
                            <div className="relative h-24 w-28 sm:h-28 sm:w-32 flex items-center justify-center overflow-hidden rounded-2xl bg-white/80 dark:bg-[#112c1c]/85 shadow-md transition-transform duration-300 group-hover:scale-105">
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
                              {plugin.builtin && (
                                <span className="absolute top-1.5 right-1.5 rounded-full bg-emerald-600/90 px-2 py-0.5 text-[10px] font-black text-white">
                                  {locale === "zh" ? "内置" : "Core"}
                                </span>
                              )}
                            </div>

                            <h3 className="mt-2.5 text-xs sm:text-sm font-black text-foreground line-clamp-1 group-hover:text-primary transition-colors">
                              {plugin.name}
                            </h3>
                            <p className="mt-0.5 text-[11px] font-medium text-muted-foreground line-clamp-1">
                              v{plugin.version} · {plugin.author}
                            </p>
                          </Link>

                          {/* Price-tag style action button */}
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
                  {/* Wooden shelf plank under the row */}
                  <div className="kiosk-wood-plank h-3.5 w-full rounded-full" />
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
