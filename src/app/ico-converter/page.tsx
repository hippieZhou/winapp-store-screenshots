"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Download,
  FileImage,
  FolderArchive,
  Loader2,
  RotateCcw,
  Sparkles,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { triggerBlobDownload } from "@/utils/export";
import {
  buildIcoFromImageUrl,
  BuiltIcoResult,
  DEFAULT_ICO_SIZES,
  downloadIcoPngSizesZip,
  ICO_AVAILABLE_SIZES,
  IconFitMode,
  IcoSize,
  loadImageElement,
  renderCustomPngBlob,
} from "@/utils/ico";

type PreviewSurface = "checker" | "dark-taskbar" | "light-desktop";

interface UploadedSource {
  name: string;
  dataUrl: string;
  width: number;
  height: number;
}

interface ToastMessage {
  type: "success" | "error";
  text: string;
}

const SAMPLE_ICON_SVG = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(
  `<svg width="512" height="512" viewBox="0 0 512 512" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#38BDF8"/>
        <stop offset="50%" stop-color="#3B82F6"/>
        <stop offset="100%" stop-color="#4F46E5"/>
      </linearGradient>
    </defs>
    <rect width="512" height="512" rx="112" fill="url(#bg)"/>
    <rect x="112" y="128" width="176" height="80" rx="40" fill="white"/>
    <rect x="112" y="248" width="288" height="72" rx="36" fill="white" fill-opacity="0.9"/>
    <rect x="112" y="360" width="208" height="56" rx="28" fill="white" fill-opacity="0.68"/>
    <circle cx="360" cy="168" r="44" fill="#BAE6FD"/>
  </svg>`
)}`;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ""));
    reader.onerror = () => reject(new Error("读取文件失败"));
    reader.readAsDataURL(file);
  });
}

export default function IcoConverterPage() {
  const [source, setSource] = useState<UploadedSource | null>(null);
  const [selectedSizes, setSelectedSizes] =
    useState<IcoSize[]>(DEFAULT_ICO_SIZES);
  const [fitMode, setFitMode] = useState<IconFitMode>("contain");
  const [paddingPercent, setPaddingPercent] = useState<number>(0);
  const [cornerRadiusPercent, setCornerRadiusPercent] = useState<number>(0);
  const [outputName, setOutputName] = useState<string>("app-icon.ico");
  const [previewSurface, setPreviewSurface] =
    useState<PreviewSurface>("checker");

  const [isDragging, setIsDragging] = useState(false);
  const [isBuilding, setIsBuilding] = useState(false);
  const [isExportingZip, setIsExportingZip] = useState(false);
  const [isExportingStoreLogo, setIsExportingStoreLogo] = useState(false);
  const [result, setResult] = useState<BuiltIcoResult | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const showToast = useCallback((type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 3200);
  }, []);

  // Automatically rebuild .ico frames whenever source or options change
  useEffect(() => {
    if (!source || selectedSizes.length === 0) {
      setResult(null);
      return;
    }

    let cancelled = false;
    setIsBuilding(true);

    void buildIcoFromImageUrl(source.dataUrl, {
      sizes: selectedSizes,
      fitMode,
      paddingPercent,
      cornerRadiusPercent,
    })
      .then((built) => {
        if (!cancelled) {
          setResult(built);
        }
      })
      .catch((err) => {
        console.error(err);
        if (!cancelled) {
          setResult(null);
          showToast("error", "生成 ICO 预览失败，请检查源图片");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsBuilding(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [
    source,
    selectedSizes,
    fitMode,
    paddingPercent,
    cornerRadiusPercent,
    showToast,
  ]);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith("image/")) {
      showToast("error", "请上传 PNG / WebP / SVG / JPG 图片文件");
      return;
    }
    try {
      const dataUrl = await readFileAsDataUrl(file);
      const img = await loadImageElement(dataUrl);
      const base = file.name.replace(/\.[^.]+$/, "") || "app-icon";
      setSource({
        name: file.name,
        dataUrl,
        width: img.naturalWidth,
        height: img.naturalHeight,
      });
      setOutputName(`${base}.ico`);
      showToast("success", `已载入图片：${file.name}`);
    } catch {
      showToast("error", "无法读取图片，请确认文件未损坏");
    }
  };

  const handleLoadSample = async () => {
    try {
      const img = await loadImageElement(SAMPLE_ICON_SVG);
      setSource({
        name: "flowdesk-sample.svg",
        dataUrl: SAMPLE_ICON_SVG,
        width: img.naturalWidth || 512,
        height: img.naturalHeight || 512,
      });
      setOutputName("flowdesk-app.ico");
      setPaddingPercent(0);
      setCornerRadiusPercent(0);
      showToast("success", "已载入示例图标");
    } catch {
      showToast("error", "载入示例图标失败");
    }
  };

  const toggleSize = (size: IcoSize) => {
    setSelectedSizes((prev) => {
      if (prev.includes(size)) {
        if (prev.length <= 1) return prev;
        return prev.filter((s) => s !== size);
      }
      return [...prev, size].sort((a, b) => a - b);
    });
  };

  const handleDownloadIco = () => {
    if (!result) return;
    const sanitizedBase =
      outputName
        .trim()
        .replace(/\.ico$/i, "")
        .replace(/[<>:"/\\|?*\x00-\x1f]/g, "-")
        .replace(/\s+/g, "_")
        .slice(0, 64) || "app-icon";
    const filename = `${sanitizedBase}.ico`;
    triggerBlobDownload(result.blob, filename);
    showToast(
      "success",
      `已导出 ${filename}（包含 ${result.frames.length} 个尺寸，${formatBytes(result.byteLength)}）`
    );
  };

  const handleDownloadStoreLogo300 = async () => {
    if (!source) return;
    setIsExportingStoreLogo(true);
    try {
      const blob = await renderCustomPngBlob(source.dataUrl, 300, {
        fitMode,
        paddingPercent,
        cornerRadiusPercent,
      });
      const sanitizedBase =
        outputName
          .trim()
          .replace(/\.ico$/i, "")
          .replace(/[<>:"/\\|?*\x00-\x1f]/g, "-")
          .replace(/\s+/g, "_")
          .slice(0, 64) || "app-icon";
      const filename = `${sanitizedBase}_StoreLogo_300x300.png`;
      triggerBlobDownload(blob, filename);
      showToast(
        "success",
        `已导出 300×300 Store Logo PNG（${formatBytes(blob.size)}）`
      );
    } catch {
      showToast("error", "导出 300×300 Store Logo 失败，请重试");
    } finally {
      setIsExportingStoreLogo(false);
    }
  };

  const handleDownloadPngZip = async () => {
    if (!result) return;
    setIsExportingZip(true);
    try {
      await downloadIcoPngSizesZip(result.frames, outputName);
      showToast("success", `已打包导出 ${result.frames.length} 个尺寸的 PNG`);
    } catch {
      showToast("error", "导出 PNG ZIP 失败，请重试");
    } finally {
      setIsExportingZip(false);
    }
  };

  const surfaceStyle: React.CSSProperties =
    previewSurface === "checker"
      ? {
          backgroundColor: "#141923",
          backgroundImage:
            "linear-gradient(45deg, rgba(148,163,184,0.12) 25%, transparent 25%), linear-gradient(-45deg, rgba(148,163,184,0.12) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, rgba(148,163,184,0.12) 75%), linear-gradient(-45deg, transparent 75%, rgba(148,163,184,0.12) 75%)",
          backgroundSize: "16px 16px",
          backgroundPosition: "0 0, 0 8px, 8px -8px, -8px 0px",
        }
      : previewSurface === "dark-taskbar"
        ? { backgroundColor: "#1c2028" }
        : { backgroundColor: "#eef2f7" };

  const preview32 =
    result?.frames.find((f) => f.size === 32) ??
    result?.frames[Math.min(1, (result?.frames.length ?? 1) - 1)];
  const preview48 =
    result?.frames.find((f) => f.size === 48) ??
    result?.frames[result.frames.length - 1];

  const isSmallSource =
    source !== null && (source.width < 256 || source.height < 256);
  const isNonSquare =
    source !== null && Math.abs(source.width - source.height) > 2;

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#0b0e14] text-slate-100">
      {/* Top Header */}
      <header className="h-14 shrink-0 border-b border-slate-800/90 bg-[#11151d] px-4 flex items-center justify-between gap-4 z-30">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            className="h-8 px-2.5 rounded-lg border border-slate-700/80 bg-slate-800/60 hover:bg-slate-700/80 text-slate-200 text-[12px] font-medium flex items-center gap-1.5 transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-slate-400" />
            <span>返回宣传图工作台</span>
          </Link>

          <div className="h-5 w-[1px] bg-slate-800 shrink-0" />

          <div className="flex items-center gap-2 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center shadow-md shadow-orange-500/20 shrink-0">
              <FileImage className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-bold text-slate-100 leading-none truncate">
                PNG 转 ICO 图标生成器
              </div>
              <div className="text-[10px] text-slate-400 mt-0.5 truncate">
                纯本地打包多分辨率 Windows 应用图标（16×16 ~ 256×256）
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            disabled={!source || isBuilding || isExportingStoreLogo}
            onClick={() => void handleDownloadStoreLogo300()}
            className="h-8 px-3 rounded-lg border border-emerald-500/40 bg-emerald-500/15 hover:bg-emerald-500/25 disabled:opacity-40 text-emerald-200 text-[12px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            title="导出 Microsoft Store Partner Center 专用 300×300 PNG 商店图标"
          >
            {isExportingStoreLogo ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <FileImage className="w-3.5 h-3.5 text-emerald-300" />
            )}
            <span className="hidden lg:inline">导出 300×300 Store Logo</span>
            <span className="lg:hidden">300×300</span>
          </button>

          <button
            type="button"
            disabled={!result || isBuilding || isExportingZip}
            onClick={() => void handleDownloadPngZip()}
            className="h-8 px-3 rounded-lg border border-slate-700/80 bg-slate-800/60 hover:bg-slate-700/80 disabled:opacity-40 text-slate-200 text-[12px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {isExportingZip ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <FolderArchive className="w-3.5 h-3.5 text-slate-400" />
            )}
            <span className="hidden sm:inline">导出各尺寸 PNG (ZIP)</span>
          </button>

          <button
            type="button"
            disabled={!result || isBuilding}
            onClick={handleDownloadIco}
            className="h-8 px-3.5 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white text-[12px] font-semibold flex items-center gap-1.5 shadow-sm shadow-blue-600/30 transition-colors cursor-pointer"
          >
            {isBuilding ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>
              下载 .ico 图标
              {result ? ` (${formatBytes(result.byteLength)})` : ""}
            </span>
          </button>
        </div>
      </header>

      {/* Main Two-Column Workspace */}
      <div className="flex-1 flex min-h-0 overflow-hidden">
        {/* Left Settings Panel */}
        <aside className="w-[340px] shrink-0 border-r border-slate-800/90 bg-[#11151d] flex flex-col h-full overflow-y-auto p-4 space-y-5">
          {/* Upload Dropzone */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                1. 上传源图片
              </span>
              {source && (
                <button
                  type="button"
                  onClick={() => {
                    setSource(null);
                    setResult(null);
                  }}
                  className="text-[11px] text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>清除</span>
                </button>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/webp,image/svg+xml,image/jpeg,image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleFile(file);
                e.target.value = "";
              }}
              className="hidden"
            />

            <div
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const file = e.dataTransfer.files?.[0];
                if (file) void handleFile(file);
              }}
              className={`rounded-xl border-2 border-dashed p-5 text-center transition-colors cursor-pointer ${
                isDragging
                  ? "border-blue-400 bg-blue-500/15"
                  : "border-slate-700/90 bg-slate-900/50 hover:border-slate-600 hover:bg-slate-800/50"
              }`}
            >
              <UploadCloud className="w-6 h-6 text-blue-400 mx-auto mb-2" />
              <div className="text-[12px] font-medium text-slate-200">
                {source ? "点击或拖拽更换图片" : "点击或拖拽上传 PNG 图标"}
              </div>
              <div className="text-[10px] text-slate-400 mt-1">
                推荐 ≥ 256×256 透明底正方形 PNG（也支持 SVG / WebP）
              </div>
            </div>

            {source && (
              <div className="p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={source.dataUrl}
                  alt={source.name}
                  className="w-11 h-11 rounded-lg object-contain border border-slate-700/80 bg-slate-950 p-1 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="text-[12px] font-medium text-slate-100 truncate">
                    {source.name}
                  </div>
                  <div className="text-[11px] font-mono text-blue-300 mt-0.5">
                    {source.width} × {source.height} px
                  </div>
                </div>
              </div>
            )}

            {(isSmallSource || isNonSquare) && (
              <div className="p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-200/90 flex items-start gap-2 leading-snug">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  {isSmallSource && "源图分辨率低于 256px，高尺寸图标可能略显模糊。"}
                  {isSmallSource && isNonSquare ? " " : ""}
                  {isNonSquare && "源图非正方形，已按下方缩放方式自动适配。"}
                </span>
              </div>
            )}
          </div>

          {/* Icon Sizes Selection */}
          <div className="pt-4 border-t border-slate-800/80 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                2. 包含分辨率 ({selectedSizes.length})
              </span>
              <div className="flex items-center gap-1.5 text-[10px]">
                <button
                  type="button"
                  onClick={() => setSelectedSizes(DEFAULT_ICO_SIZES)}
                  className="text-blue-400 hover:text-blue-300 cursor-pointer"
                >
                  推荐
                </button>
                <span className="text-slate-600">/</span>
                <button
                  type="button"
                  onClick={() => setSelectedSizes([16, 32, 48, 256])}
                  className="text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  精简
                </button>
                <span className="text-slate-600">/</span>
                <button
                  type="button"
                  onClick={() => setSelectedSizes([...ICO_AVAILABLE_SIZES])}
                  className="text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  全选
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {ICO_AVAILABLE_SIZES.map((size) => {
                const checked = selectedSizes.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => toggleSize(size)}
                    className={`h-8 px-2 rounded-lg border text-[11px] font-mono font-medium flex items-center justify-between transition-colors cursor-pointer ${
                      checked
                        ? "bg-blue-600/20 border-blue-500/70 text-blue-200"
                        : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <span>
                      {size}×{size}
                    </span>
                    {checked && <Check className="w-3 h-3 text-blue-400" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fit, Padding & Corner Radius */}
          <div className="pt-4 border-t border-slate-800/80 space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                3. 图标微调
              </span>
              {(paddingPercent > 0 ||
                cornerRadiusPercent > 0 ||
                fitMode !== "contain") && (
                <button
                  type="button"
                  onClick={() => {
                    setFitMode("contain");
                    setPaddingPercent(0);
                    setCornerRadiusPercent(0);
                  }}
                  className="text-[11px] text-blue-400 hover:text-blue-300 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>复位</span>
                </button>
              )}
            </div>

            <div>
              <span className="block text-[11px] text-slate-300 mb-1.5">
                比例适配方式
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: "contain", label: "居中适应（推荐）" },
                    { id: "cover", label: "居中铺满裁切" },
                  ] as { id: IconFitMode; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFitMode(opt.id)}
                    className={`h-8 rounded-lg text-[11px] font-medium border transition-colors cursor-pointer ${
                      fitMode === opt.id
                        ? "bg-blue-600/20 border-blue-500 text-blue-200"
                        : "bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-slate-300">安全内边距 (Padding)</span>
                <span className="font-mono text-blue-400">
                  {paddingPercent}%
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={20}
                step={1}
                value={paddingPercent}
                onChange={(e) =>
                  setPaddingPercent(parseInt(e.target.value, 10))
                }
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] mb-1">
                <span className="text-slate-300">圆角裁切</span>
                <span className="font-mono text-blue-400">
                  {cornerRadiusPercent === 50
                    ? "圆形 (50%)"
                    : `${cornerRadiusPercent}%`}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={50}
                step={2}
                value={cornerRadiusPercent}
                onChange={(e) =>
                  setCornerRadiusPercent(parseInt(e.target.value, 10))
                }
                className="w-full accent-blue-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Output Filename */}
          <div className="pt-4 border-t border-slate-800/80 space-y-1.5">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              4. 输出文件名
            </label>
            <input
              type="text"
              value={outputName}
              onChange={(e) => setOutputName(e.target.value)}
              placeholder="app-icon.ico"
              className="w-full h-8 px-2.5 rounded-lg bg-slate-900/80 border border-slate-700/80 focus:border-blue-500 text-[12px] font-mono text-slate-100 outline-none"
            />
          </div>
        </aside>

        {/* Right Preview Stage */}
        <main className="flex-1 h-full overflow-y-auto studio-stage-bg p-6 lg:p-10">
          {!source || !result ? (
            <div className="h-full min-h-[420px] flex flex-col items-center justify-center text-center max-w-md mx-auto space-y-5">
              <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-700/80 flex items-center justify-center shadow-2xl">
                <FileImage className="w-8 h-8 text-blue-400" />
              </div>
              <div className="space-y-2">
                <h1 className="text-[18px] font-bold text-slate-100">
                  上传 PNG，一键打包标准 Windows .ico 图标
                </h1>
                <p className="text-[13px] text-slate-400 leading-relaxed">
                  完全在浏览器本地处理，不上传服务器。支持同时嵌入 16×16 至
                  256×256 多套高清尺寸，直接用于 WinUI 3、Electron、Tauri、WPF
                  与 Visual Studio 工程。
                </p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-9 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[13px] font-semibold flex items-center gap-2 shadow-lg shadow-blue-600/25 transition-colors cursor-pointer"
                >
                  <UploadCloud className="w-4 h-4" />
                  <span>选择 PNG 图片</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleLoadSample()}
                  className="h-9 px-4 rounded-xl border border-slate-700 bg-slate-800/70 hover:bg-slate-700/80 text-slate-200 text-[13px] font-medium flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  <span>载入示例图标体验</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="max-w-5xl mx-auto space-y-6 pb-8">
              {/* Surface Switcher & Summary */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-[15px] font-bold text-slate-100">
                    多尺寸实景预览
                  </h2>
                  <p className="text-[12px] text-slate-400 mt-0.5">
                    已生成 {result.frames.length} 个嵌入尺寸 · 最终 .ico 体积{" "}
                    <span className="font-mono text-emerald-400">
                      {formatBytes(result.byteLength)}
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-1 p-1 rounded-xl bg-[#11151d] border border-slate-800">
                  {(
                    [
                      { id: "checker", label: "透明棋盘" },
                      { id: "dark-taskbar", label: "Win11 暗色" },
                      { id: "light-desktop", label: "Win11 浅色" },
                    ] as { id: PreviewSurface; label: string }[]
                  ).map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setPreviewSurface(s.id)}
                      className={`h-7 px-3 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                        previewSurface === s.id
                          ? "bg-blue-600 text-white"
                          : "text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Windows 11 Taskbar & Desktop Context Preview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-slate-800/90 bg-[#11151d]/90 p-4 space-y-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Windows 11 任务栏实景模拟 (32px)
                  </div>
                  <div className="h-12 rounded-xl bg-[#1e222b] border border-white/10 px-4 flex items-center justify-center gap-3 shadow-inner">
                    <div className="w-8 h-8 rounded-md bg-white/5 border border-white/5" />
                    <div className="w-8 h-8 rounded-md bg-white/5 border border-white/5" />
                    <div className="relative w-10 h-10 rounded-md bg-white/10 border border-white/10 flex items-center justify-center">
                      {preview32 && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={preview32.dataUrl}
                          alt="Taskbar icon preview"
                          width={26}
                          height={26}
                          className="block"
                        />
                      )}
                      <span className="absolute bottom-0.5 w-3.5 h-[3px] rounded-full bg-sky-400" />
                    </div>
                    <div className="w-8 h-8 rounded-md bg-white/5 border border-white/5" />
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800/90 bg-[#11151d]/90 p-4 space-y-3">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    桌面快捷方式模拟 (48px)
                  </div>
                  <div
                    className="h-24 rounded-xl border border-white/10 flex items-center justify-center gap-8"
                    style={surfaceStyle}
                  >
                    <div className="flex flex-col items-center gap-1.5">
                      {preview48 && (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={preview48.dataUrl}
                          alt="Desktop shortcut preview"
                          width={48}
                          height={48}
                          className="block drop-shadow"
                        />
                      )}
                      <span
                        className={`text-[11px] font-medium px-1.5 py-0.5 rounded ${
                          previewSurface === "light-desktop"
                            ? "text-slate-800"
                            : "text-slate-100"
                        }`}
                      >
                        {outputName.replace(/\.ico$/i, "") || "MyApp"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* All Selected Sizes Matrix */}
              <div className="rounded-2xl border border-slate-800/90 bg-[#11151d]/90 p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    全部嵌入尺寸明细（1:1 真实像素比例）
                  </span>
                  <span className="text-[11px] text-slate-500 font-mono">
                    32-bit RGBA PNG-in-ICO
                  </span>
                </div>

                <div className="flex flex-wrap items-end gap-5">
                  {[...result.frames].reverse().map((frame) => (
                    <div
                      key={frame.size}
                      className="flex flex-col items-center gap-2"
                    >
                      <div
                        className="rounded-xl border border-slate-700/70 p-3 flex items-center justify-center shadow-inner"
                        style={{
                          ...surfaceStyle,
                          minWidth: Math.max(76, frame.size + 24),
                          minHeight: Math.max(76, frame.size + 24),
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={frame.dataUrl}
                          alt={`${frame.size}x${frame.size}`}
                          width={frame.size}
                          height={frame.size}
                          style={{
                            width: `${frame.size}px`,
                            height: `${frame.size}px`,
                            imageRendering:
                              frame.size <= 32 ? "pixelated" : "auto",
                          }}
                          className="block"
                        />
                      </div>
                      <div className="text-center">
                        <div className="text-[12px] font-mono font-semibold text-slate-200">
                          {frame.size}×{frame.size}
                        </div>
                        <div className="text-[10px] font-mono text-slate-400">
                          {formatBytes(frame.pngBytes.byteLength)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div
          className={`fixed top-16 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl border shadow-2xl text-[12px] font-medium backdrop-blur-md ${
            toast.type === "success"
              ? "bg-emerald-950/90 border-emerald-500/40 text-emerald-100"
              : "bg-rose-950/90 border-rose-500/40 text-rose-100"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          ) : (
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          )}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}
