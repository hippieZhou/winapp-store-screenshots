"use client";

import React, { useId } from "react";
import { MockupVariant } from "@/types/schema";

interface MockAppPreviewProps {
  variant: MockupVariant;
}

export const DefaultAppLogo: React.FC<{ size?: number }> = ({ size = 20 }) => {
  const gradId = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="32" y2="32">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="8" fill={`url(#${gradId})`} />
      <rect x="7" y="8" width="11" height="5" rx="2.5" fill="white" />
      <rect
        x="7"
        y="15.5"
        width="18"
        height="4.5"
        rx="2.25"
        fill="white"
        fillOpacity="0.88"
      />
      <rect
        x="7"
        y="22.5"
        width="13"
        height="3.5"
        rx="1.75"
        fill="white"
        fillOpacity="0.65"
      />
      <circle cx="22.5" cy="10.5" r="2.75" fill="#BAE6FD" />
    </svg>
  );
};

export const MockAppPreview: React.FC<MockAppPreviewProps> = ({ variant }) => {
  const isDark = variant !== "command";

  const surfaceBg = isDark ? "#181b22" : "#f8fafc";
  const sidebarBg = isDark ? "#13161c" : "#f1f5f9";
  const cardBg = isDark ? "#20242e" : "#ffffff";
  const borderCol = isDark ? "rgba(255,255,255,0.08)" : "rgba(15,23,42,0.08)";
  const textPrimary = isDark ? "#f1f5f9" : "#0f172a";
  const textSecondary = isDark ? "#94a3b8" : "#64748b";
  const accentSoft = isDark ? "rgba(59,130,246,0.18)" : "rgba(59,130,246,0.1)";

  if (variant === "analytics") {
    return (
      <div
        className="w-full h-full flex select-none overflow-hidden"
        style={{ backgroundColor: surfaceBg, color: textPrimary }}
      >
        {/* Slim Navigation Rail */}
        <div
          className="w-[210px] shrink-0 p-5 flex flex-col gap-5"
          style={{
            backgroundColor: sidebarBg,
            borderRight: `1px solid ${borderCol}`,
          }}
        >
          <div className="flex items-center gap-2.5">
            <DefaultAppLogo size={24} />
            <div>
              <div className="text-[13px] font-semibold leading-tight">
                FlowDesk
              </div>
              <div
                className="text-[11px]"
                style={{ color: textSecondary }}
              >
                Enterprise Workspace
              </div>
            </div>
          </div>

          <div className="space-y-1">
            {[
              { name: "效能总览", active: true, badge: "Live" },
              { name: "迭代燃尽图", active: false },
              { name: "深度专注报告", active: false },
              { name: "自动化任务", active: false, badge: "12" },
              { name: "团队目标 OKR", active: false },
            ].map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between px-3 py-2 rounded-lg text-[12px] font-medium"
                style={{
                  backgroundColor: item.active ? accentSoft : "transparent",
                  color: item.active ? "#3b82f6" : textSecondary,
                }}
              >
                <span>{item.name}</span>
                {item.badge && (
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold"
                    style={{
                      backgroundColor: item.active
                        ? "#3b82f6"
                        : isDark
                          ? "rgba(255,255,255,0.08)"
                          : "rgba(15,23,42,0.08)",
                      color: item.active ? "#ffffff" : textSecondary,
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div
            className="mt-auto p-3.5 rounded-xl"
            style={{
              backgroundColor: cardBg,
              border: `1px solid ${borderCol}`,
            }}
          >
            <div
              className="text-[11px] font-medium"
              style={{ color: textSecondary }}
            >
              本地索引引擎
            </div>
            <div className="mt-1 flex items-center justify-between">
              <span className="text-[12px] font-semibold">健康运行中</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
            </div>
            <div
              className="mt-2 h-1.5 rounded-full overflow-hidden"
              style={{
                backgroundColor: isDark
                  ? "rgba(255,255,255,0.08)"
                  : "rgba(15,23,42,0.08)",
              }}
            >
              <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-sky-400 to-blue-500" />
            </div>
          </div>
        </div>

        {/* Main Analytics Body */}
        <div className="flex-1 p-6 flex flex-col gap-5 overflow-hidden">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[18px] font-bold tracking-tight">
                团队交付与专注洞察
              </div>
              <div className="text-[12px]" style={{ color: textSecondary }}>
                最近 14 天 · 自动汇总自 GitHub、Linear 与本地专注计时器
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div
                className="px-3 py-1.5 rounded-lg text-[11px] font-medium"
                style={{
                  backgroundColor: cardBg,
                  border: `1px solid ${borderCol}`,
                  color: textSecondary,
                }}
              >
                2026 Q4
              </div>
              <div className="px-3.5 py-1.5 rounded-lg text-[11px] font-semibold bg-blue-600 text-white">
                导出周报
              </div>
            </div>
          </div>

          {/* KPI Strip */}
          <div className="grid grid-cols-3 gap-4">
            {[
              {
                label: "平均深度专注",
                value: "5.4 hrs",
                delta: "+28.4%",
                color: "#38bdf8",
              },
              {
                label: "里程碑按期率",
                value: "96.8%",
                delta: "+6.2%",
                color: "#34d399",
              },
              {
                label: "自动化节省工时",
                value: "34.5 hrs",
                delta: "本周",
                color: "#a78bfa",
              },
            ].map((kpi) => (
              <div
                key={kpi.label}
                className="p-4 rounded-xl"
                style={{
                  backgroundColor: cardBg,
                  border: `1px solid ${borderCol}`,
                }}
              >
                <div
                  className="text-[11px] font-medium"
                  style={{ color: textSecondary }}
                >
                  {kpi.label}
                </div>
                <div className="mt-2 flex items-baseline justify-between">
                  <span className="text-[24px] font-bold tracking-tight">
                    {kpi.value}
                  </span>
                  <span
                    className="text-[11px] font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      color: kpi.color,
                      backgroundColor: isDark
                        ? "rgba(255,255,255,0.06)"
                        : "rgba(15,23,42,0.05)",
                    }}
                  >
                    {kpi.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Chart Card */}
          <div
            className="flex-1 p-5 rounded-xl flex flex-col justify-between min-h-0"
            style={{
              backgroundColor: cardBg,
              border: `1px solid ${borderCol}`,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="text-[13px] font-semibold">
                每日交付速率与专注趋势
              </div>
              <div className="flex items-center gap-4 text-[11px]">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <span style={{ color: textSecondary }}>任务完成</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" />
                  <span style={{ color: textSecondary }}>深度专注</span>
                </span>
              </div>
            </div>

            <div className="flex-1 flex items-end gap-3 pt-4">
              {[48, 62, 55, 76, 84, 72, 94, 88, 79, 96, 91, 100].map(
                (val, idx) => (
                  <div
                    key={idx}
                    className="flex-1 h-full flex flex-col justify-end gap-1.5"
                  >
                    <div
                      className="w-full rounded-t-md"
                      style={{
                        height: `${val}%`,
                        background:
                          idx >= 9
                            ? "linear-gradient(180deg, #38bdf8 0%, #2563eb 100%)"
                            : isDark
                              ? "linear-gradient(180deg, rgba(59,130,246,0.65) 0%, rgba(37,99,235,0.25) 100%)"
                              : "linear-gradient(180deg, rgba(59,130,246,0.75) 0%, rgba(147,197,253,0.45) 100%)",
                      }}
                    />
                    <div
                      className="text-[10px] text-center"
                      style={{ color: textSecondary }}
                    >
                      D{idx + 1}
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "command") {
    return (
      <div
        className="w-full h-full flex flex-col justify-between p-6 select-none overflow-hidden relative"
        style={{ backgroundColor: surfaceBg, color: textPrimary }}
      >
        {/* Subtle background workspace cards */}
        <div className="flex items-center justify-between opacity-75">
          <div className="flex items-center gap-2.5">
            <DefaultAppLogo size={22} />
            <span className="text-[13px] font-semibold">FlowDesk Command</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className="px-2.5 py-1 rounded-md text-[11px] font-medium"
              style={{
                backgroundColor: cardBg,
                border: `1px solid ${borderCol}`,
                color: textSecondary,
              }}
            >
              Alt + Space
            </span>
          </div>
        </div>

        {/* Center Command Palette Modal */}
        <div
          className="my-auto mx-auto w-[86%] rounded-2xl overflow-hidden"
          style={{
            backgroundColor: cardBg,
            border: `1px solid ${
              isDark ? "rgba(255,255,255,0.14)" : "rgba(15,23,42,0.12)"
            }`,
            boxShadow: isDark
              ? "0 24px 60px rgba(0,0,0,0.55)"
              : "0 20px 50px rgba(15,23,42,0.14)",
          }}
        >
          {/* Search Input Row */}
          <div
            className="px-5 py-4 flex items-center gap-3"
            style={{ borderBottom: `1px solid ${borderCol}` }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2.2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M20 20l-3.5-3.5" strokeLinecap="round" />
            </svg>
            <span className="text-[15px] font-medium">
              创建 Q4 发布检查清单并同步到 GitHub
            </span>
            <span className="w-[2px] h-4 bg-blue-500 animate-pulse" />
            <span
              className="ml-auto text-[11px] px-2 py-0.5 rounded font-medium"
              style={{
                backgroundColor: accentSoft,
                color: "#3b82f6",
              }}
            >
              AI 动作
            </span>
          </div>

          {/* Command Suggestions */}
          <div className="p-2.5 space-y-1">
            {[
              {
                title: "新建智能工作流 · Release Checklist",
                sub: "自动关联 PR #412 与 Microsoft Store 提审规范",
                shortcut: "Enter",
                active: true,
              },
              {
                title: "切换 Windows 11 专注模式 (45 分钟)",
                sub: "静音通知并开启番茄钟倒计时",
                shortcut: "Ctrl + F",
                active: false,
              },
              {
                title: "检索本地知识库 · Fluent Design 规范.md",
                sub: "上次编辑于 12 分钟前 · 匹配 4 处高亮",
                shortcut: "Ctrl + O",
                active: false,
              },
              {
                title: "导出当前画板为 4K 无损宣传图",
                sub: "3840 × 2160 Opaque PNG · 符合商店审核标准",
                shortcut: "Ctrl + E",
                active: false,
              },
            ].map((cmd) => (
              <div
                key={cmd.title}
                className="px-3.5 py-2.5 rounded-xl flex items-center justify-between"
                style={{
                  backgroundColor: cmd.active ? accentSoft : "transparent",
                }}
              >
                <div>
                  <div
                    className="text-[13px] font-semibold"
                    style={{
                      color: cmd.active ? "#2563eb" : textPrimary,
                    }}
                  >
                    {cmd.title}
                  </div>
                  <div
                    className="text-[11px] mt-0.5"
                    style={{ color: textSecondary }}
                  >
                    {cmd.sub}
                  </div>
                </div>
                <span
                  className="text-[10px] font-mono px-2 py-1 rounded-md shrink-0"
                  style={{
                    backgroundColor: isDark
                      ? "rgba(255,255,255,0.08)"
                      : "rgba(15,23,42,0.06)",
                    color: textSecondary,
                  }}
                >
                  {cmd.shortcut}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Status Strip */}
        <div
          className="flex items-center justify-between text-[11px] pt-2"
          style={{ color: textSecondary }}
        >
          <span>已索引 14,820 篇本地文档 · 延迟 11ms</span>
          <span>WinUI 3 · Native ARM64 & x64</span>
        </div>
      </div>
    );
  }

  // Default: "workspace" variant
  return (
    <div
      className="w-full h-full flex select-none overflow-hidden"
      style={{ backgroundColor: surfaceBg, color: textPrimary }}
    >
      {/* Left Navigation Sidebar */}
      <div
        className="w-[215px] shrink-0 p-4 flex flex-col gap-4"
        style={{
          backgroundColor: sidebarBg,
          borderRight: `1px solid ${borderCol}`,
        }}
      >
        <div className="flex items-center gap-2.5 px-1.5">
          <DefaultAppLogo size={24} />
          <div className="min-w-0">
            <div className="text-[13px] font-bold truncate">
              FlowDesk Studio
            </div>
            <div
              className="text-[10px] truncate"
              style={{ color: textSecondary }}
            >
              Pro Workspace
            </div>
          </div>
        </div>

        {/* Search Pill */}
        <div
          className="px-3 py-1.5 rounded-lg text-[11px] flex items-center justify-between"
          style={{
            backgroundColor: cardBg,
            border: `1px solid ${borderCol}`,
            color: textSecondary,
          }}
        >
          <span>快速搜索...</span>
          <span className="font-mono text-[10px] opacity-75">Ctrl K</span>
        </div>

        {/* Nav Items */}
        <div className="space-y-1">
          {[
            { label: "今日焦点", count: "6", active: true },
            { label: "产品路线图", count: "18", active: false },
            { label: "设计评审文档", count: "4", active: false },
            { label: "AI 灵感草稿", count: "9", active: false },
            { label: "已归档项目", count: "", active: false },
          ].map((nav) => (
            <div
              key={nav.label}
              className="px-3 py-2 rounded-lg flex items-center justify-between text-[12px] font-medium"
              style={{
                backgroundColor: nav.active ? accentSoft : "transparent",
                color: nav.active ? "#3b82f6" : textSecondary,
              }}
            >
              <span>{nav.label}</span>
              {nav.count && (
                <span className="text-[10px] font-semibold opacity-80">
                  {nav.count}
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Bottom Storage / Sync Card */}
        <div
          className="mt-auto p-3 rounded-xl space-y-1.5"
          style={{
            backgroundColor: cardBg,
            border: `1px solid ${borderCol}`,
          }}
        >
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-semibold">本地 AI 模型</span>
            <span className="text-emerald-400 font-semibold">就绪</span>
          </div>
          <div className="text-[10px]" style={{ color: textSecondary }}>
            NPU 硬件加速已开启 · 0ms 网络依赖
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-6 flex flex-col gap-5 overflow-hidden">
        {/* Top Action Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[18px] font-bold tracking-tight">
                Q4 桌面版发布计划
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400">
                进行中
              </span>
            </div>
            <div className="text-[12px] mt-0.5" style={{ color: textSecondary }}>
              3 个核心里程碑 · 距离 Microsoft Store 上架还有 4 天
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex -space-x-2 mr-1">
              {["#3b82f6", "#8b5cf6", "#06b6d4"].map((bg, i) => (
                <div
                  key={i}
                  className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                  style={{
                    backgroundColor: bg,
                    border: `2px solid ${surfaceBg}`,
                  }}
                >
                  {["QZ", "AL", "MK"][i]}
                </div>
              ))}
            </div>
            <div className="px-3.5 py-1.5 rounded-lg bg-blue-600 text-white text-[11px] font-semibold">
              + 新建任务
            </div>
          </div>
        </div>

        {/* 3-Column Kanban / Task Cards */}
        <div className="grid grid-cols-3 gap-4 flex-1 min-h-0">
          {[
            {
              col: "待处理",
              dot: "#94a3b8",
              items: [
                {
                  title: "完善 ARM64 安装包签名",
                  tag: "工程",
                  tagColor: "#38bdf8",
                  progress: 35,
                },
                {
                  title: "多语言 Store 文案校对",
                  tag: "增长",
                  tagColor: "#a78bfa",
                  progress: 50,
                },
              ],
            },
            {
              col: "开发中",
              dot: "#3b82f6",
              items: [
                {
                  title: "Mica Alt 标题栏与深色主题适配",
                  tag: "Fluent UI",
                  tagColor: "#60a5fa",
                  progress: 82,
                },
                {
                  title: "4K 宣传图无损导出管线",
                  tag: "核心功能",
                  tagColor: "#34d399",
                  progress: 90,
                },
              ],
            },
            {
              col: "已完成",
              dot: "#10b981",
              items: [
                {
                  title: "全局快捷键命令面板引擎",
                  tag: "性能",
                  tagColor: "#fbbf24",
                  progress: 100,
                },
                {
                  title: "离线 SQLite 加密同步层",
                  tag: "安全",
                  tagColor: "#34d399",
                  progress: 100,
                },
              ],
            },
          ].map((column) => (
            <div
              key={column.col}
              className="rounded-xl p-3.5 flex flex-col gap-3"
              style={{
                backgroundColor: isDark
                  ? "rgba(255,255,255,0.03)"
                  : "rgba(15,23,42,0.03)",
                border: `1px solid ${borderCol}`,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: column.dot }}
                  />
                  <span className="text-[12px] font-semibold">
                    {column.col}
                  </span>
                </div>
                <span className="text-[11px]" style={{ color: textSecondary }}>
                  {column.items.length}
                </span>
              </div>

              <div className="space-y-2.5 flex-1">
                {column.items.map((task) => (
                  <div
                    key={task.title}
                    className="p-3 rounded-lg space-y-2.5"
                    style={{
                      backgroundColor: cardBg,
                      border: `1px solid ${borderCol}`,
                    }}
                  >
                    <span
                      className="inline-block px-2 py-0.5 rounded text-[10px] font-semibold"
                      style={{
                        color: task.tagColor,
                        backgroundColor: isDark
                          ? "rgba(255,255,255,0.06)"
                          : "rgba(15,23,42,0.05)",
                      }}
                    >
                      {task.tag}
                    </span>
                    <div className="text-[12px] font-semibold leading-snug">
                      {task.title}
                    </div>
                    <div className="flex items-center gap-2">
                      <div
                        className="flex-1 h-1.5 rounded-full overflow-hidden"
                        style={{
                          backgroundColor: isDark
                            ? "rgba(255,255,255,0.08)"
                            : "rgba(15,23,42,0.08)",
                        }}
                      >
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${task.progress}%`,
                            backgroundColor: task.tagColor,
                          }}
                        />
                      </div>
                      <span
                        className="text-[10px] font-mono"
                        style={{ color: textSecondary }}
                      >
                        {task.progress}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
