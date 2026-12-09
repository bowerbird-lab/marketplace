import * as React from "react";
import { Link } from "@tanstack/react-router";
import type { MarketplacePlugin } from "../data/plugins";
import { getPluginIcon } from "./plugin-icon";

interface Props {
  plugin: MarketplacePlugin;
  tag: string;
  mascotSrc?: string;
}

export function HeroFeaturedCard({
  plugin,
  tag,
  mascotSrc = "/mascot/mascot-jump.png",
}: Props) {
  const Icon = getPluginIcon(plugin.iconName);

  return (
    <Link
      to="/plugins/$pluginId"
      params={{ pluginId: plugin.id }}
      className="group spring-hover relative flex-1 min-h-[340px] sm:min-h-[420px] lg:min-h-[460px] rounded-[30px] sm:rounded-[38px] overflow-hidden shadow-md hover:shadow-2xl border-2 border-emerald-400/40 dark:border-emerald-500/30 flex flex-col justify-end isolate [transform:translateZ(0)] cursor-pointer bg-gradient-to-br from-emerald-500 via-green-600 to-teal-700"
      style={{
        WebkitMaskImage: "-webkit-radial-gradient(white, black)",
      }}
    >
      {/* Cover Image or Clean Green Gradient Backdrop (No Checkerboard) */}
      {plugin.coverUrl ? (
        <img
          src={plugin.coverUrl}
          alt={plugin.name}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none group-hover:scale-105 transition-transform duration-500"
          loading="eager"
        />
      ) : (
        <div
          className="hidden sm:block absolute top-8 -right-10 w-64 h-12 bg-lime-300/20 -rotate-12 border-y border-white/25 pointer-events-none"
          aria-hidden="true"
        />
      )}
      <div
        className="absolute -right-12 -top-12 w-72 h-72 rounded-full bg-lime-300/20 blur-2xl pointer-events-none group-hover:scale-125 transition-transform duration-500"
        aria-hidden="true"
      />

      {/* Floating Transparent Mascot Sticker */}
      <div className="absolute top-4 right-4 sm:top-6 sm:right-6 z-10 pointer-events-none select-none">
        <img
          src={mascotSrc}
          alt="Bowerbird Mascot"
          className="w-28 h-28 sm:w-40 sm:h-40 lg:w-44 lg:h-44 object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.3)] animate-mascot-float group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300"
          loading="eager"
        />
      </div>

      {/* Bottom Gradient Overlay */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-emerald-950/90 via-emerald-950/35 via-45% to-transparent" />

      {/* Content Container */}
      <div className="relative z-10 p-5 sm:p-7 md:p-8 space-y-4">
        <div className="space-y-2 max-w-xl pr-16 sm:pr-32">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-lime-300 text-emerald-950 shadow-sm">
            {tag}
          </span>
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-white leading-snug tracking-tight drop-shadow-sm">
            {plugin.name}：{plugin.tagline || plugin.description}
          </h2>
          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            {plugin.extensions.slice(0, 5).map((ext) => (
              <span
                key={ext}
                className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-white/20 text-white backdrop-blur-xs font-semibold border border-white/20"
              >
                .{ext}
              </span>
            ))}
            {plugin.extensions.length > 5 && (
              <span className="text-[11px] text-lime-200 font-mono font-bold">
                +{plugin.extensions.length - 5}
              </span>
            )}
          </div>
        </div>

        {/* Bottom Plugin Info Bar */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shrink-0 border border-white/30 text-white shadow-md group-hover:rotate-6 transition-transform">
              <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <h3 className="font-bold text-sm leading-tight text-white truncate drop-shadow-xs">
                {plugin.name}
              </h3>
              <p className="text-xs text-emerald-100/85 truncate mt-0.5 drop-shadow-xs">
                {plugin.author}
                {plugin.rating > 0 &&
                  ` • ${plugin.rating}★ (${plugin.downloadsCount} 次安装)`}
              </p>
            </div>
          </div>

          <span className="arcade-btn px-4 py-2 rounded-full font-extrabold text-xs text-emerald-950 bg-lime-300 hover:bg-lime-200 shadow-sm transition shrink-0 ml-3">
            GO! 查看详情 →
          </span>
        </div>
      </div>
    </Link>
  );
}
