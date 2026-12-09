import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Star, ArrowRight } from "reicon-react";
import type { MarketplacePlugin } from "../data/plugins";
import { getPluginIcon } from "./plugin-icon";
import { BuiltinBadge } from "./builtin-badge";
import { PluginActionButton } from "./plugin-action-button";

interface Props {
  plugins: MarketplacePlugin[];
  title?: string;
  subtitle?: string;
  onInstall?: (plugin: MarketplacePlugin, e: React.MouseEvent) => void;
}

const TILE_TINTS = [
  "from-emerald-400/75 to-emerald-800/90",
  "from-lime-400/75 to-green-800/90",
  "from-teal-400/75 to-emerald-900/90",
  "from-green-400/75 to-teal-900/90",
  "from-emerald-500/75 to-green-950/90",
  "from-lime-500/75 to-emerald-900/90",
];

/**
 * Multi-item skewed arcade menu grid inspired by Image 2,
 * featuring dynamic hover/focus activation, corner star pops,
 * and a live bottom info/action bar.
 */
export function ArcadeMenuGrid({
  plugins,
  title = "PLUGIN MENU",
  subtitle,
  onInstall,
}: Props) {
  const [activeId, setActiveId] = React.useState<string>(() => plugins[0]?.id ?? "");

  React.useEffect(() => {
    if (plugins.length > 0 && !plugins.some((p) => p.id === activeId)) {
      setActiveId(plugins[0].id);
    }
  }, [plugins, activeId]);

  if (plugins.length === 0) return null;

  const activePlugin = plugins.find((p) => p.id === activeId) ?? plugins[0];
  const ActiveIcon = getPluginIcon(activePlugin.iconName);

  return (
    <section className="relative rounded-[34px] comic-card bg-gradient-to-br from-emerald-400 via-green-500 to-emerald-600 dark:from-emerald-950 dark:via-emerald-900 dark:to-green-950 p-4 sm:p-6 md:p-8 overflow-visible">
      {/* Top Tilted Arcade Menu Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="inline-flex items-center gap-2.5 bg-emerald-950 text-lime-300 px-4 py-1.5 rounded-2xl -rotate-1 shadow-md border-2 border-lime-300/60">
          <span className="w-2.5 h-2.5 rounded-full bg-lime-300 animate-pulse" />
          <span className="text-sm sm:text-base font-black tracking-wider uppercase">
            {title}
          </span>
        </div>
        {subtitle && (
          <span className="text-xs font-extrabold text-emerald-950 dark:text-lime-200 bg-lime-200/90 dark:bg-emerald-950/80 px-3.5 py-1 rounded-full border border-emerald-950/20 dark:border-lime-300/30">
            {subtitle}
          </span>
        )}
      </div>

      {/* Multi-Item 3-Column Skewed Arcade Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {plugins.map((plugin, idx) => {
          const Icon = getPluginIcon(plugin.iconName);
          const isActive = plugin.id === activePlugin.id;
          const tint = TILE_TINTS[idx % TILE_TINTS.length];

          return (
            <div
              key={plugin.id}
              onMouseEnter={() => setActiveId(plugin.id)}
              onFocus={() => setActiveId(plugin.id)}
              className="relative group"
            >
              {/* Active Corner Star Stickers (Image 2 homage) */}
              {isActive && (
                <>
                  <div className="absolute -top-3 -right-2 z-30 pointer-events-none animate-star-twinkle drop-shadow-md">
                    <Star weight="Filled" className="w-7 h-7 text-amber-300" />
                  </div>
                  <div className="absolute -bottom-2.5 -left-2 z-30 pointer-events-none animate-star-twinkle drop-shadow-md">
                    <Star weight="Filled" className="w-6 h-6 text-lime-300" />
                  </div>
                </>
              )}

              <Link
                to="/plugins/$pluginId"
                params={{ pluginId: plugin.id }}
                className={`block rounded-[24px] -skew-x-2 comic-card overflow-hidden cursor-pointer bg-emerald-950 ${
                  isActive
                    ? "comic-card-active ring-4 ring-lime-300"
                    : "opacity-90 hover:opacity-100"
                }`}
              >
                {/* Upper Visual Area */}
                <div className="relative h-32 sm:h-36 overflow-hidden">
                  {plugin.coverUrl ? (
                    <img
                      src={plugin.coverUrl}
                      alt={plugin.name}
                      className={`w-full h-full object-cover skew-x-2 scale-105 transition-all duration-300 ${
                        isActive ? "saturate-125 scale-110" : "saturate-75 group-hover:saturate-110"
                      }`}
                      loading="lazy"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${tint} bg-halftone-green`} />
                  )}

                  {/* Green Tint Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-emerald-950/90 via-emerald-950/20 to-transparent transition-opacity ${
                      isActive ? "opacity-70" : "opacity-85"
                    }`}
                  />

                  {/* Top-Left Icon Badge & Top-Right Builtin/Version */}
                  <div className="absolute top-3 left-3.5 right-3.5 flex items-center justify-between gap-2 skew-x-2">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center border-2 shadow-sm transition-transform duration-300 ${
                        isActive
                          ? "bg-lime-300 text-emerald-950 border-emerald-950 scale-110 -rotate-6"
                          : "bg-emerald-950/80 text-lime-300 border-lime-300/40"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <BuiltinBadge plugin={plugin} />
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-950/80 text-lime-200 border border-lime-300/30">
                        v{plugin.version}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Bottom Arcade Stripe + Title Bar */}
                <div className="bg-emerald-950 border-t-2 border-emerald-800 px-4 py-2.5 arcade-stripe-bar flex items-center justify-between gap-2">
                  <div className="skew-x-2 min-w-0 flex-1">
                    <h3
                      className={`font-extrabold text-sm sm:text-[15px] truncate transition-colors ${
                        isActive ? "text-lime-300" : "text-white"
                      }`}
                    >
                      {plugin.name}
                    </h3>
                  </div>
                  <div className="skew-x-2 shrink-0">
                    <PluginActionButton plugin={plugin} onInstall={onInstall} />
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Bottom Interactive Comic Info Bar (Image 2 homage) */}
      <div className="mt-7 rounded-[24px] comic-card bg-card px-4 sm:px-6 py-3.5 sm:py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          <div className="w-11 h-11 rounded-2xl bg-primary/15 text-primary border-2 border-primary/30 flex items-center justify-center shrink-0">
            <ActiveIcon className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-extrabold text-sm sm:text-base text-foreground truncate">
                {activePlugin.name}
              </span>
              {activePlugin.extensions.slice(0, 4).map((ext) => (
                <span
                  key={ext}
                  className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-surface text-primary border border-border"
                >
                  .{ext}
                </span>
              ))}
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground line-clamp-1 mt-0.5">
              {activePlugin.tagline || activePlugin.description}
            </p>
          </div>
        </div>

        {/* Arcade Prompt Action Buttons */}
        <div className="flex items-center gap-2.5 shrink-0">
          <Link
            to="/plugins/$pluginId"
            params={{ pluginId: activePlugin.id }}
            className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-950 dark:bg-lime-300 text-lime-300 dark:text-emerald-950 text-xs font-extrabold cursor-pointer"
          >
            <span className="w-4 h-4 rounded-full bg-lime-300 text-emerald-950 dark:bg-emerald-950 dark:text-lime-300 text-[10px] font-black flex items-center justify-center">
              A
            </span>
            <span>查看详情</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
