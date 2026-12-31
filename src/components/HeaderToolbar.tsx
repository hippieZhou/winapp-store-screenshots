"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  Download,
  FileImage,
  FileJson,
  FolderArchive,
  Loader2,
  Redo2,
  RotateCcw,
  Undo2,
  Upload,
} from "lucide-react";
import appIcon from "@/app/icon.png";
import { CANVAS_PRESETS } from "@/data/presets";
import { useStudioStore } from "@/store/useStudioStore";

interface HeaderToolbarProps {
  isExportingPng: boolean;
  isExportingZip: boolean;
  zipProgress: string | null;
  onExportCurrentPng: () => void;
  onExportAllZip: () => void;
  onExportJson: () => void;
  onImportJsonFile: (file: File) => void;
  onRequestReset: () => void;
}

export const HeaderToolbar: React.FC<HeaderToolbarProps> = ({
  isExportingPng,
  isExportingZip,
  zipProgress,
  onExportCurrentPng,
  onExportAllZip,
  onExportJson,
  onImportJsonFile,
  onRequestReset,
}) => {
  const projectName = useStudioStore((s) => s.projectName);
  const setProjectName = useStudioStore((s) => s.setProjectName);
  const canvasPresetId = useStudioStore((s) => s.canvasPresetId);
  const slidesCount = useStudioStore((s) => s.slides.length);
  const canUndo = useStudioStore((s) => s.past.length > 0);
  const canRedo = useStudioStore((s) => s.future.length > 0);
  const undo = useStudioStore((s) => s.undo);
  const redo = useStudioStore((s) => s.redo);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const preset = CANVAS_PRESETS[canvasPresetId];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImportJsonFile(file);
    }
    e.target.value = "";
  };

  return (
    <header className="h-14 shrink-0 border-b border-slate-800/90 bg-[#11151d] px-4 flex items-center justify-between gap-4 z-30">
      {/* Left: Brand & Editable Project Name */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={appIcon.src}
            alt="WinApp Store Screenshots"
            className="w-8 h-8 rounded-lg object-contain shrink-0 drop-shadow-[0_2px_8px_rgba(56,189,248,0.28)]"
          />
          <div className="hidden sm:block">
            <div className="text-[13px] font-bold text-slate-100 leading-none tracking-tight">
              WinApp Store Screenshots
            </div>
            <div className="text-[10px] text-slate-400 mt-0.5">
              Microsoft Store 宣传图工作台
            </div>
          </div>
        </div>

        <div className="h-5 w-[1px] bg-slate-800 shrink-0" />

        <input
          type="text"
          value={projectName}
          onChange={(e) => setProjectName(e.target.value)}
          aria-label="项目名称"
          className="bg-transparent hover:bg-slate-800/60 focus:bg-slate-800/90 text-[13px] font-medium text-slate-100 px-2.5 py-1.5 rounded-md border border-transparent focus:border-blue-500/60 outline-none transition-colors w-44 sm:w-56 truncate"
        />

        <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800/80 border border-slate-700/60 text-[11px] font-mono text-slate-300 shrink-0">
          <span>
            {preset.exportWidth} × {preset.exportHeight}
          </span>
          <span className="text-slate-500">·</span>
          <span className="text-emerald-400">Opaque PNG</span>
        </span>

        <Link
          href="/ico-converter"
          className="h-8 px-2.5 rounded-lg border border-amber-500/35 bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 text-[12px] font-medium flex items-center gap-1.5 transition-colors shrink-0"
          title="打开 PNG 转 ICO 图标生成工具"
        >
          <FileImage className="w-3.5 h-3.5 text-amber-300" />
          <span className="hidden md:inline">PNG 转 ICO</span>
        </Link>
      </div>

      {/* Right: History, Reset, JSON Schema I/O & Export Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <div className="flex items-center gap-1">
          <button
            type="button"
            disabled={!canUndo}
            onClick={undo}
            className="h-8 w-8 rounded-lg border border-slate-700/80 bg-slate-800/60 hover:bg-slate-700/80 disabled:opacity-35 disabled:pointer-events-none text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            title="撤销 (Ctrl+Z)"
            aria-label="撤销"
          >
            <Undo2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            disabled={!canRedo}
            onClick={redo}
            className="h-8 w-8 rounded-lg border border-slate-700/80 bg-slate-800/60 hover:bg-slate-700/80 disabled:opacity-35 disabled:pointer-events-none text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            title="重做 (Ctrl+Y / Ctrl+Shift+Z)"
            aria-label="重做"
          >
            <Redo2 className="w-3.5 h-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={onRequestReset}
          className="h-8 px-2.5 rounded-lg border border-slate-700/80 bg-slate-800/60 hover:bg-rose-500/15 hover:border-rose-500/40 hover:text-rose-200 text-slate-300 text-[12px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          title="恢复默认示例项目"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span className="hidden xl:inline">重置</span>
        </button>

        <div className="h-5 w-[1px] bg-slate-800 mx-0.5" />

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFileChange}
          className="hidden"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="h-8 px-2.5 rounded-lg border border-slate-700/80 bg-slate-800/60 hover:bg-slate-700/80 text-slate-200 text-[12px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          title="导入 JSON 配置文件"
        >
          <Upload className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden md:inline">导入 JSON</span>
        </button>

        <button
          type="button"
          onClick={onExportJson}
          className="h-8 px-2.5 rounded-lg border border-slate-700/80 bg-slate-800/60 hover:bg-slate-700/80 text-slate-200 text-[12px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          title="导出标准 JSON 配置"
        >
          <FileJson className="w-3.5 h-3.5 text-slate-400" />
          <span className="hidden md:inline">导出 JSON</span>
        </button>

        <div className="h-5 w-[1px] bg-slate-800 mx-0.5" />

        <button
          type="button"
          disabled={isExportingPng || isExportingZip}
          onClick={onExportCurrentPng}
          className="h-8 px-3 rounded-lg border border-blue-500/40 bg-blue-500/15 hover:bg-blue-500/25 disabled:opacity-50 text-blue-200 text-[12px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          {isExportingPng ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <Download className="w-3.5 h-3.5" />
          )}
          <span>导出当前 PNG</span>
        </button>

        <button
          type="button"
          disabled={isExportingPng || isExportingZip}
          onClick={onExportAllZip}
          className="h-8 px-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-[12px] font-semibold flex items-center gap-1.5 shadow-sm shadow-blue-600/30 transition-colors cursor-pointer"
        >
          {isExportingZip ? (
            <Loader2 className="w-3.5 h-3.5 animate-spin" />
          ) : (
            <FolderArchive className="w-3.5 h-3.5" />
          )}
          <span>
            {isExportingZip && zipProgress
              ? `打包中 ${zipProgress}`
              : `导出全部 ZIP (${slidesCount})`}
          </span>
        </button>
      </div>
    </header>
  );
};
