import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Star } from "reicon-react";
import type { MarketplacePlugin } from "../data/plugins";
import { getPluginIcon } from "./plugin-icon";
import { BuiltinBadge } from "./builtin-badge";
import { PluginActionButton } from "./plugin-action-button";

interface Props {
  plugin: MarketplacePlugin;
  rank?: number;
  highlight?: boolean;
  onInstall?: (plugin: MarketplacePlugin, e: React.MouseEvent) => void;
}

const KIND_LABELS: Record<string, string> = {
  preview: "预览",
  metadata: "元数据",
  resolver: "解析",
  action: "动作",
};

/**
 * Floating-avatar card inspired by clean catalog cards:
 * oversized rounded icon anchored at top-left, rating/badge at top-right,
 * title & tagline in the middle, pill action + metadata footer.
 */
export function PluginGridCard({ plugin, rank, highlight = false, onInstall }: Props) {
  const Icon = getPluginIcon(plugin.iconName);
  const summary = plugin.tagline || plugin.description;
  const ratingText = plugin.rating > 0 ? `${plugin.rating}/5` : `v${plugin.version}`;

  return (
    <div className="pt-6 h-full">
      <div
        className={`relative h-full spring-hover bg-card rounded-[30px] px-5 pt-10 pb-5 border-2 flex flex-col justify-between group ${
          highlight
            ? "border-primary/60 shadow-md"
            : "border-border/80 hover:border-primary/60 hover:shadow-xl"
        }`}
      >
        {/* Floating Top-Left Icon Badge */}
        <Link
          to="/plugins/$pluginId"
          params={{ pluginId: plugin.id }}
          className="absolute -top-6 left-5 w-14 h-14 rounded-full bg-surface text-primary flex items-center justify-center border-2 border-primary/30 ring-4 ring-background shadow-sm group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300 cursor-pointer"
        >
          <Icon className="w-6 h-6" />
          {typeof rank === "number" && (
            <span className="absolute -bottom-0.5 -right-0.5 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-extrabold flex items-center justify-center ring-2 ring-card">
              {rank}
            </span>
          )}
        </Link>

        {/* Top-Right Rating / Builtin Pill */}
        <div className="flex items-center justify-end gap-1.5 min-h-[22px] mb-2">
          <BuiltinBadge plugin={plugin} />
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-muted-foreground">
            {plugin.rating > 0 && (
              <Star weight="Filled" className="w-3.5 h-3.5 text-amber-500" />
            )}
            <span>{ratingText}</span>
          </span>
        </div>

        {/* Optional 16:9 Cover Thumbnail */}
        {plugin.coverUrl && (
          <Link
            to="/plugins/$pluginId"
            params={{ pluginId: plugin.id }}
            className="block rounded-2xl overflow-hidden aspect-[16/9] mb-3 border border-border/60 bg-surface cursor-pointer"
          >
            <img
              src={plugin.coverUrl}
              alt={`${plugin.name} cover`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              loading="lazy"
            />
          </Link>
        )}

        {/* Title & Subtitle */}
        <Link
          to="/plugins/$pluginId"
          params={{ pluginId: plugin.id }}
          className="block space-y-1.5 flex-1 cursor-pointer"
        >
          <h3 className="font-bold text-[15px] text-foreground leading-snug line-clamp-1 group-hover:text-primary transition-colors">
            {plugin.name}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 min-h-[2.25rem]">
            {summary}
          </p>
        </Link>

        {/* Bottom Row: Pill Action Button + Metadata */}
        <div className="flex items-center justify-between gap-2 pt-4 mt-3 border-t border-border/50">
          <PluginActionButton plugin={plugin} onInstall={onInstall} />

          <div className="text-right min-w-0">
            <span className="text-[11px] font-semibold text-foreground block truncate">
              {KIND_LABELS[plugin.kind] || plugin.kind}
            </span>
            <span className="text-[10px] text-muted-foreground font-mono block truncate">
              {plugin.extensions.length > 0
                ? plugin.extensions
                    .slice(0, 2)
                    .map((e) => `.${e}`)
                    .join(" ")
                : `${plugin.downloadsCount} 次`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
