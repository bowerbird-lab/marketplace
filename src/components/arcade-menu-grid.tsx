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

/**
 * Painterly storybook-game plugin grid with soft rounded cards,
 * 16:9 WebP covers, twinkling active stars, and a live bottom info bar.
 */
export function ArcadeMenuGrid({
  plugins,
  title = "PLUGIN WORLD",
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
    <section className="relative rounded-[36px] bg-card/75 backdrop-blur-md border border-border/70 p-5 sm:p-7 md:p-8 shadow-[0_20px_50px_-20px_rgba(22,163,74,0.18)]">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="inline-flex items-center gap-2.5 bg-primary/12 text-primary px-4 py-1.5 rounded-full border border-primary/25">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-xs sm:text-sm font-black tracking-wide uppercase">
            {title}
          </span>
        </div>
        {subtitle && (
          <span className="text-xs font-bold text-muted-foreground bg-surface px-3.5 py-1.5 rounded-full border border-border/60">
            {subtitle}
          </span>
        )}
      </div>

      {/* 3-Column Storybook Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {plugins.map((plugin) => {
          const Icon = getPluginIcon(plugin.iconName);
          const isActive = plugin.id === activePlugin.id;

          return (
            <div
              key={plugin.id}
              onMouseEnter={() => setActiveId(plugin.id)}
              onFocus={() => setActiveId(plugin.id)}
              className="relative group"
            >
              {isActive && (
                <div className="absolute -top-2.5 -right-2 z-30 pointer-events-none animate-star-twinkle drop-shadow-sm">
                  <Star weight="Filled" className="w-6 h-6 text-amber-400" />
                </div>
              )}

              <Link
                to="/plugins/$pluginId"
                params={{ pluginId: plugin.id }}
                className={`block rounded-[28px] story-card overflow-hidden cursor-pointer bg-card ${
                  isActive ? "story-card-active ring-2 ring-primary/60" : ""
                }`}
              >
                {/* 16:9 Cover Artwork */}
                <div className="relative aspect-[16/9] overflow-hidden bg-surface">
                  {plugin.coverUrl ? (
                    <img
                      src={plugin.coverUrl}
                      alt={plugin.name}
                      className={`w-full h-full object-cover transition-transform duration-500 ${
                        isActive ? "scale-105" : "group-hover:scale-105"
                      }`}
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-emerald-400/25 via-lime-300/20 to-teal-500/25 bg-halftone-green" />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />

                  {/* Floating Icon + Version */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <div
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center backdrop-blur-md border transition-transform duration-300 ${
                        isActive
                          ? "bg-primary text-primary-foreground border-white/40 scale-105"
                          : "bg-black/40 text-white border-white/20"
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="flex items-center gap-1.5">
                      <BuiltinBadge plugin={plugin} />
                      <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-black/45 text-white backdrop-blur-xs">
                        v{plugin.version}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4 flex items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <h3 className="font-extrabold text-sm sm:text-[15px] text-foreground truncate group-hover:text-primary transition-colors">
                      {plugin.name}
                    </h3>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {plugin.tagline || plugin.description}
                    </p>
                  </div>
                  <div className="shrink-0">
                    <PluginActionButton plugin={plugin} onInstall={onInstall} />
                  </div>
                </div>
              </Link>
            </div>
          );
        })}
      </div>

      {/* Bottom Interactive Storybook Info Bar */}
      <div className="mt-7 rounded-[26px] story-card bg-surface/90 px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0 flex-1">
          <div className="w-11 h-11 rounded-2xl bg-primary/15 text-primary flex items-center justify-center shrink-0">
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
                  className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-card text-primary border border-border"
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

        <Link
          to="/plugins/$pluginId"
          params={{ pluginId: activePlugin.id }}
          className="arcade-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary text-primary-foreground text-xs font-extrabold cursor-pointer shrink-0"
        >
          <span>查看详情</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </section>
  );
}
