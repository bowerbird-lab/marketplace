import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import * as React from "react";
import { Search as SearchIcon, X, Book2 as BookOpen } from "reicon-react";
import { searchPlugins, usePluginsCatalog } from "../data/plugins";
import { ArcadeMenuGrid } from "../components/arcade-menu-grid";
import { BottomRightCategoryDock } from "../components/bottom-right-category-dock";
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
  const { t } = useI18n();
  const navigate = useNavigate();

  const [inputVal, setInputVal] = React.useState(q || "");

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

  return (
    <div className="p-4 sm:p-6 lg:p-8 w-full space-y-6 sm:space-y-8 bg-background text-foreground transition-colors duration-200 max-w-[1440px] mx-auto">
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-black text-foreground tracking-tight">
          {query ? t("searchPage.resultsFor", { query }) : t("all")}
        </h1>
        <p className="text-xs text-muted-foreground font-medium">
          {t("searchPage.foundCount", { count: plugins.length })}
        </p>
      </div>

      {/* Search Input Bar */}
      <form onSubmit={handleSearch} className="relative max-w-xl">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
        <input
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          placeholder={t("searchPlaceholder")}
          className="w-full pl-11 pr-11 py-3 bg-card story-card rounded-full text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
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

      {/* Results Grid */}
      {plugins.length > 0 ? (
        <ArcadeMenuGrid
          plugins={plugins}
          title="SEARCH RESULTS"
          subtitle={t("searchPage.foundCount", { count: plugins.length })}
        />
      ) : (
        <div className="text-center py-20 space-y-4 bg-card rounded-[34px] story-card">
          <img
            src="/art/leaf-mushroom.webp"
            alt="Bowerbird Mascot"
            className="w-24 h-24 mx-auto object-contain animate-mascot-wiggle drop-shadow-md"
          />
          <h2 className="text-lg font-bold text-foreground">{t("searchPage.noResults")}</h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            {t("searchPage.noResultsDesc", { query })}
          </p>
          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setInputVal("");
                navigate({ to: "/search", search: { q: "" } });
              }}
              className="arcade-btn inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-primary text-primary-foreground font-bold text-xs cursor-pointer"
            >
              <span>查看全部插件</span>
            </button>
            <Link
              to="/docs"
              className="spring-hover inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-secondary hover:bg-surface text-foreground font-bold text-xs border-2 border-border"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>开发此类插件</span>
            </Link>
          </div>
        </div>
      )}

      <BottomRightCategoryDock />
    </div>
  );
}
