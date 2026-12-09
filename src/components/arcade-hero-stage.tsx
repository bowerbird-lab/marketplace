import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Flash, ArrowRight } from "reicon-react";
import type { MarketplacePlugin } from "../data/plugins";
import { getPluginIcon } from "./plugin-icon";

interface Props {
  plugins: MarketplacePlugin[];
}

const PANEL_CONFIG = [
  {
    span: "md:col-span-7",
    mascot: "/mascot/mascot-jump.png",
    gradient: "from-emerald-500/85 via-green-600/80 to-emerald-900/90",
    accentBg: "bg-lime-300 text-emerald-950",
    tag: "HOT PICK",
  },
  {
    span: "md:col-span-5",
    mascot: "/mascot/mascot-rocket.png",
    gradient: "from-lime-500/85 via-emerald-600/80 to-teal-900/90",
    accentBg: "bg-amber-300 text-emerald-950",
    tag: "FAST",
  },
  {
    span: "md:col-span-5",
    mascot: "/mascot/mascot-sparkle.png",
    gradient: "from-teal-500/85 via-emerald-700/80 to-emerald-950/90",
    accentBg: "bg-emerald-200 text-emerald-950",
    tag: "MAGIC",
  },
  {
    span: "md:col-span-7",
    mascot: "/mascot/mascot-peek.png",
    gradient: "from-green-600/85 via-emerald-800/80 to-emerald-950/95",
    accentBg: "bg-lime-300 text-emerald-950",
    tag: "FEATURED",
  },
] as const;

/**
 * 4-panel comic-bento Hero stage inspired by Image 1,
 * using Bowerbird Green + transparent Nano Banana 3 mascot stickers.
 */
export function ArcadeHeroStage({ plugins }: Props) {
  const stagePlugins = plugins.slice(0, 4);
  const [activeIdx, setActiveIdx] = React.useState(0);

  if (stagePlugins.length === 0) return null;

  return (
    <section className="relative rounded-[34px] comic-card bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700 p-4 sm:p-6 md:p-7 overflow-visible">
      {/* Subtle Radial Glows (No Checkerboard) */}
      <div
        className="absolute inset-0 rounded-[32px] overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute -left-16 -top-16 w-72 h-72 rounded-full bg-lime-300/25 blur-3xl" />
        <div className="absolute -right-12 -bottom-12 w-80 h-80 rounded-full bg-teal-300/20 blur-3xl" />
      </div>

      {/* Stage Header Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-5">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950 text-lime-300 text-xs font-extrabold tracking-wider uppercase shadow-sm">
          <Flash weight="Filled" className="w-3.5 h-3.5 text-lime-300" />
          <span>BOWERBIRD ARCADE</span>
        </div>

        <span className="text-xs font-bold text-emerald-950 bg-lime-300/95 px-3 py-1 rounded-full shadow-xs">
          选择关卡 · 探索精选插件
        </span>
      </div>

      {/* 4-Panel Comic Bento Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-3.5 sm:gap-4">
        {stagePlugins.map((plugin, idx) => {
          const cfg = PANEL_CONFIG[idx % PANEL_CONFIG.length];
          const Icon = getPluginIcon(plugin.iconName);
          const isActive = activeIdx === idx;

          return (
            <Link
              key={plugin.id}
              to="/plugins/$pluginId"
              params={{ pluginId: plugin.id }}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              className={`${cfg.span} group relative min-h-[155px] sm:min-h-[175px] rounded-[26px] comic-card overflow-visible flex flex-col justify-between p-4 sm:p-5 cursor-pointer bg-emerald-950 ${
                isActive ? "ring-4 ring-lime-300/80" : ""
              }`}
            >
              {/* Clipped Cover Background + Green Tint */}
              <div className="absolute inset-0 rounded-[23px] overflow-hidden pointer-events-none">
                {plugin.coverUrl && (
                  <img
                    src={plugin.coverUrl}
                    alt={plugin.name}
                    className="w-full h-full object-cover opacity-55 group-hover:opacity-75 group-hover:scale-105 transition-all duration-300"
                    loading="eager"
                  />
                )}
                <div className={`absolute inset-0 bg-gradient-to-r ${cfg.gradient}`} />
              </div>

              {/* Popping Transparent Mascot Sticker */}
              <img
                src={cfg.mascot}
                alt="Bowerbird Mascot"
                className="w-24 h-24 sm:w-28 sm:h-28 object-contain absolute -top-5 -right-2 sm:-top-6 sm:right-2 z-20 pointer-events-none select-none drop-shadow-[0_10px_14px_rgba(0,0,0,0.35)] transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-6"
                loading="eager"
              />

              {/* Top Sticker Badge */}
              <div className="relative z-10 flex items-center gap-2 pr-20">
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black tracking-wide shadow-sm ${cfg.accentBg}`}
                >
                  <span>GO!</span>
                  <ArrowRight className="w-3 h-3" />
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/35 text-white backdrop-blur-xs">
                  {cfg.tag}
                </span>
              </div>

              {/* Bottom Title & Desc */}
              <div className="relative z-10 flex items-end justify-between gap-3 pt-4 pr-16 sm:pr-24">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white shrink-0 border border-white/25">
                      <Icon className="w-4 h-4" />
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-white truncate drop-shadow-xs">
                      {plugin.name}
                    </h3>
                  </div>
                  <p className="text-xs text-emerald-100/90 line-clamp-1 mt-1 drop-shadow-xs">
                    {plugin.tagline || plugin.description}
                  </p>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
