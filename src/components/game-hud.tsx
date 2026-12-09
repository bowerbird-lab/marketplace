import * as React from "react";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Category2, Book2, InfoCircle, Search, Home } from "reicon-react";
import { AppIconMark } from "./logo";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import { DesktopContext } from "../lib/desktop-context";
import { useI18n } from "../lib/i18n";

/**
 * Floating top Game HUD:
 * - Left: Illustrated Bowerbird Logo + Title + Connection dot
 * - Center: Game stage navigation (Lobby / Catalog / Docs / About)
 * - Right: Search pill + ThemeToggle + LanguageSwitcher
 */
export function GameHud() {
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname;
  const { t } = useI18n();
  const { connected } = React.useContext(DesktopContext);
  const [searchTerm, setSearchTerm] = React.useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate({ to: "/search", search: { q: searchTerm.trim() } });
    }
  };

  const navItems = [
    { to: "/", label: "大厅", icon: Home, active: pathname === "/" },
    {
      to: "/category/$name",
      params: { name: "all" },
      label: "插件图鉴",
      icon: Category2,
      active: pathname.startsWith("/category"),
    },
    { to: "/docs", label: "开发文档", icon: Book2, active: pathname === "/docs" },
    { to: "/about", label: "关于", icon: InfoCircle, active: pathname === "/about" },
  ] as const;

  return (
    <header className="sticky top-0 z-50 px-3 sm:px-6 pt-3 pb-2 pointer-events-none">
      <div className="max-w-[1520px] mx-auto rounded-full bg-card/85 backdrop-blur-xl border border-border/80 shadow-[0_10px_30px_-10px_rgba(16,85,42,0.18)] px-3 sm:px-5 py-2 flex flex-wrap items-center justify-between gap-2.5 pointer-events-auto">
        {/* Left: Brand + Connection Dot */}
        <Link to="/" className="flex items-center gap-2.5 group shrink-0">
          <AppIconMark size="md" />
          <div className="flex flex-col">
            <span className="font-black text-sm sm:text-base tracking-tight text-foreground leading-none">
              Bowerbird
            </span>
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-muted-foreground mt-0.5 leading-none">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  connected ? "bg-emerald-500 animate-pulse" : "bg-amber-400"
                }`}
              />
              <span>{connected ? "客户端在线" : "网页模式"}</span>
            </span>
          </div>
        </Link>

        {/* Center: Game Stage Nav Pills */}
        <nav className="flex items-center gap-1 bg-surface/80 p-1 rounded-full border border-border/60 overflow-x-auto no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.label}
                to={item.to}
                params={"params" in item ? item.params : undefined}
                className={`inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer shrink-0 ${
                  item.active
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-card/80"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right: Search + ThemeToggle + LanguageSwitcher */}
        <div className="flex items-center gap-2 shrink-0">
          <form onSubmit={handleSearch} className="relative hidden lg:block w-48">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t("sidebar.searchPlaceholder")}
              className="w-full pl-8 pr-3 py-1.5 rounded-full bg-surface/90 border border-border text-xs text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 transition"
            />
          </form>

          <ThemeToggle />
          <LanguageSwitcher className="hidden sm:inline-block" />
        </div>
      </div>
    </header>
  );
}
