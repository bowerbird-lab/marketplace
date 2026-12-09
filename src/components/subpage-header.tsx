import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Book2, Search } from "reicon-react";
import { AppIconMark } from "./logo";
import { useI18n } from "../lib/i18n";

interface Props {
  title: string;
  subtitle?: string;
  badge?: string;
  mascotSrc?: string;
}

/**
 * Full-width anime-styled subpage header:
 * Title & branding anchored on the LEFT, search & docs on the RIGHT.
 */
export function SubpageHeader({
  title,
  subtitle,
  badge,
  mascotSrc = "/mascot/mascot-rocket.png",
}: Props) {
  const { t } = useI18n();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = React.useState("");

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate({ to: "/search", search: { q: searchTerm.trim() } });
    }
  };

  return (
    <header className="relative rounded-[32px] comic-card bg-gradient-to-r from-emerald-500 via-green-600 to-teal-700 p-5 sm:p-7 overflow-visible">
      <div className="flex flex-wrap items-center justify-between gap-4 relative z-10">
        {/* LEFT: Back + Title */}
        <div className="flex items-center gap-4 min-w-0">
          <Link
            to="/"
            className="spring-hover shrink-0 inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-emerald-950/90 text-lime-300 text-xs font-extrabold border-2 border-lime-300/40 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>大厅</span>
          </Link>

          <AppIconMark size="md" className="hidden sm:flex ring-2 ring-lime-300/60" />

          <div className="min-w-0">
            {badge && (
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-lime-300 text-emerald-950 text-[10px] font-black uppercase tracking-wider mb-1">
                {badge}
              </span>
            )}
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight truncate drop-shadow-[0_2px_0_rgba(5,46,22,0.8)]">
              {title}
            </h1>
            {subtitle && (
              <p className="text-xs sm:text-sm text-emerald-50/90 truncate mt-0.5 font-medium">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* RIGHT: Search + Docs + Mascot */}
        <div className="flex flex-wrap items-center gap-2.5">
          <form onSubmit={handleSearch} className="relative w-44 sm:w-56">
            <Search className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-emerald-800" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t("sidebar.searchPlaceholder")}
              className="w-full pl-9 pr-3 py-1.5 rounded-full bg-white/95 text-emerald-950 placeholder-emerald-700/70 text-xs font-semibold border-2 border-emerald-950 shadow-[2px_2px_0_0_#052e16] focus:outline-none focus:ring-2 focus:ring-lime-300"
            />
          </form>

          <Link
            to="/docs"
            className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-lime-300 text-emerald-950 text-xs font-black border-2 border-emerald-950 cursor-pointer"
          >
            <Book2 className="w-3.5 h-3.5" />
            <span>{t("docs")}</span>
          </Link>

          <img
            src={mascotSrc}
            alt="Bowerbird Mascot"
            className="hidden md:block w-14 h-14 object-contain animate-mascot-float drop-shadow-md select-none"
          />
        </div>
      </div>
    </header>
  );
}
