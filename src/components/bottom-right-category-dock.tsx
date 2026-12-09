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
        <div className="rounded-[26px] comic-card bg-emerald-950/95 backdrop-blur-md p-3 max-w-[320px] sm:max-w-[380px] flex flex-wrap justify-end gap-2 shadow-2xl">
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
                className={`spring-hover inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold border-2 cursor-pointer ${
                  isActive
                    ? "bg-lime-300 text-emerald-950 border-emerald-950"
                    : "bg-emerald-900/90 text-white border-emerald-700 hover:bg-lime-300 hover:text-emerald-950 hover:border-emerald-950"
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
        className="arcade-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-lime-300 text-emerald-950 text-xs font-black border-2 border-emerald-950 shadow-lg cursor-pointer"
      >
        <Category2 weight="Filled" className="w-4 h-4" />
        <span>{open ? "收起分类" : "插件分类"}</span>
      </button>
    </div>
  );
}
