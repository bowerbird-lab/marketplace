import { createFileRoute, Link } from "@tanstack/react-router";
import * as React from "react";
import { ArrowRight, Book2, Category2, Sparkles } from "reicon-react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

const COMPANIONS = [
  {
    name: "探险小园丁",
    role: "主视觉向导",
    desc: "戴着暖橘色探险围巾的园丁鸟，负责把你喜欢的预览与扩展带回桌面端。",
    art: "/art/bird-hero.webp",
  },
  {
    name: "星叶魔法师",
    role: "AI 与元数据",
    desc: "手捧发光薄荷叶灯笼，照亮每一张图像的 Prompt 与隐藏元数据。",
    art: "/art/bird-magic.webp",
  },
  {
    name: "乘风滑翔手",
    role: "极速预览",
    desc: "带着嫩绿树叶在画布间轻盈滑翔，带来丝滑无感的原生格式预览体验。",
    art: "/art/bird-fly.webp",
  },
  {
    name: "蘑菇小芽",
    role: "森林小伙伴",
    desc: "栖息在绿荫底部的森林小蘑菇，默默守护社区插件的每一次更新与打包。",
    art: "/art/leaf-mushroom.webp",
  },
] as const;

function AboutPage() {
  return (
    <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col">
      {/* Full-bleed Storybook Hero Banner */}
      <section className="relative w-full overflow-hidden min-h-[360px] flex items-center px-6 sm:px-12 lg:px-16 py-12">
        <img
          src="/art/lobby-bg.webp"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/80 via-emerald-900/55 to-emerald-950/35 pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center w-full">
          <div className="md:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-lime-300 text-emerald-950 text-xs font-black">
              <Sparkles weight="Filled" className="w-3.5 h-3.5" />
              <span>ABOUT BOWERBIRD</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              让桌面创意资产探索
              <br />
              像一场森林冒险
            </h1>
            <p className="text-sm sm:text-base text-emerald-50/90 max-w-xl leading-relaxed">
              Bowerbird Marketplace 是 Bowerbird 桌面端的官方插件生态中心。所有插件均经过自动化打包与安全校验，支持一键唤起安装、实时更新检测与原生预览扩展。
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/category/$name"
                params={{ name: "all" }}
                className="arcade-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-lime-300 text-emerald-950 text-xs font-black"
              >
                <Category2 className="w-4 h-4" />
                <span>浏览插件图鉴</span>
              </Link>
              <Link
                to="/docs"
                className="spring-hover inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/20 hover:bg-white/30 text-white backdrop-blur-md text-xs font-bold border border-white/25"
              >
                <Book2 className="w-4 h-4" />
                <span>开发你的第一个插件</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center">
            <img
              src="/logo-illustrated.webp"
              alt="Bowerbird Emblem"
              className="w-48 h-48 sm:w-56 sm:h-56 object-contain drop-shadow-[0_18px_30px_rgba(0,0,0,0.4)] animate-mascot-float"
            />
          </div>
        </div>
      </section>

      {/* Mascot Companions Showcase (open full-bleed band, no card boxes) */}
      <section className="w-full px-6 sm:px-12 lg:px-16 py-10 space-y-6 bg-emerald-50/40 dark:bg-emerald-950/20">
        <div className="flex items-center justify-between">
          <h2 className="text-xl sm:text-2xl font-black text-foreground tracking-tight">
            认识森林里的伙伴们
          </h2>
          <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
            STORYBOOK COMPANIONS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {COMPANIONS.map((c) => (
            <div
              key={c.name}
              className="flex flex-col items-center text-center space-y-3 py-4"
            >
              <div className="w-36 h-36 rounded-full bg-emerald-500/10 flex items-center justify-center p-2">
                <img
                  src={c.art}
                  alt={c.name}
                  className="w-30 h-30 object-contain animate-mascot-float drop-shadow-md"
                />
              </div>
              <span className="text-[11px] font-extrabold text-primary bg-primary/10 px-3 py-0.5 rounded-full">
                {c.role}
              </span>
              <h3 className="text-lg font-black text-foreground">{c.name}</h3>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-xs">{c.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Open Source Links (full-bleed bottom band) */}
      <section className="w-full px-6 sm:px-12 lg:px-16 py-8 flex flex-wrap items-center justify-between gap-4 border-t border-border/50">
        <div className="space-y-1">
          <h3 className="text-lg font-black text-foreground">开源生态仓库</h3>
          <p className="text-xs sm:text-sm text-muted-foreground">
            基于 TanStack Start、React 19、Cloudflare Workers 与 @bowerbird/plugin-sdk 构建
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="https://github.com/bowerbird-lab/bowerbird"
            target="_blank"
            rel="noreferrer"
            className="spring-hover px-4 py-2 rounded-full bg-surface text-foreground text-xs font-bold border border-border"
          >
            Bowerbird Desktop ↗
          </a>
          <a
            href="https://github.com/bowerbird-lab/plugins"
            target="_blank"
            rel="noreferrer"
            className="spring-hover px-4 py-2 rounded-full bg-surface text-foreground text-xs font-bold border border-border"
          >
            Official Plugins ↗
          </a>
          <a
            href="https://github.com/bowerbird-lab/marketplace"
            target="_blank"
            rel="noreferrer"
            className="spring-hover px-4 py-2 rounded-full bg-surface text-foreground text-xs font-bold border border-border"
          >
            Marketplace ↗
          </a>
        </div>
      </section>
    </div>
  );
}
