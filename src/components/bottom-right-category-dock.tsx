import * as React from "react";
import { Link } from "@tanstack/react-router";
import { Category2 } from "reicon-react";
import { usePluginsCatalog } from "../data/plugins";
import { getCategoryIcon } from "./plugin-icon";
import { useI18n } from "../lib/i18n";

interface Props {
  activeCategory?: string;
}

/**
 * Floating bottom-right anime category dock for subpages,
 * keeping all dynamic categories anchored in the bottom-right corner.
 */
export function BottomRightCategoryDock({ activeCategory }: Props) {
  const { locale } = useI18n();
  const { categories } = usePluginsCatalog();
  const [open, setOpen] = React.useState(false);

  if (categories.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {open && (
        <div className="rounded-[28px] story-card bg-card/95 backdrop-blur-xl p-3.5 max-w-[320px] sm:max-w-[380px] flex flex-wrap justify-end gap-2 shadow-2xl">
          {categories.map((cat) => {
            const Icon = getCategoryIcon(cat.icon);
            const label = locale === "zh" ? cat.name : cat.enName;
            const isActive = activeCategory?.toLowerCase() === cat.id.toLowerCase();
            return (
              <Link
                key={cat.id}
                to="/category/$name"
                params={{ name: cat.id }}
                onClick={() => setOpen(false)}
                className={`spring-hover inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                  isActive
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-surface text-foreground border-border hover:bg-primary hover:text-primary-foreground hover:border-primary"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
                <span className="text-[10px] font-mono opacity-80">{cat.count}</span>
              </Link>
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="arcade-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary text-primary-foreground text-xs font-extrabold shadow-lg cursor-pointer"
      >
        <Category2 weight="Filled" className="w-4 h-4" />
        <span>{open ? "收起分类" : "插件分类"}</span>
      </button>
    </div>
  );
}
