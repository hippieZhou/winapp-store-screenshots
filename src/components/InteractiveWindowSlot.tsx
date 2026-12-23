"use client";

import React, { useCallback, useRef, useState } from "react";
import { Move, RotateCcw } from "lucide-react";
import { SlideAssetsConfig, SlideWindowConfig } from "@/types/schema";
import { WindowsFrame } from "./WindowsFrame";

interface InteractiveWindowSlotProps {
  /** Logical bounding box width in canvas pixels */
  boxWidth: number;
  /** Logical bounding box height in canvas pixels */
  boxHeight: number;
  /** When true (Poster Spotlight), fills width and extends height by image ratio */
  bleedBottom?: boolean;
  /** When true (3D Perspective Hero), applies subtle commercial 3D perspective tilt */
  tilt3D?: boolean;
  windowConfig: SlideWindowConfig;
  assets: SlideAssetsConfig;
  interactive?: boolean;
  previewScale?: number;
  onUpdateWindow?: (partial: Partial<SlideWindowConfig>) => void;
}

type CornerHandle = "nw" | "ne" | "sw" | "se";

const SNAP_THRESHOLD_PX = 10;

export const InteractiveWindowSlot: React.FC<InteractiveWindowSlotProps> = ({
  boxWidth,
  boxHeight,
  bleedBottom = false,
  tilt3D = false,
  windowConfig,
  assets,
  interactive = false,
  previewScale = 1,
  onUpdateWindow,
}) => {
  const [measuredDims, setMeasuredDims] = useState<{
    url: string;
    width: number;
    height: number;
  } | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [dragMode, setDragMode] = useState<"idle" | "move" | "resize">("idle");
  const frameWrapperRef = useRef<HTMLDivElement>(null);

  const handleImageMeasured = useCallback(
    (width: number, height: number) => {
      if (!assets.screenshotUrl) return;
      setMeasuredDims((prev) => {
        if (
          prev &&
          prev.url === assets.screenshotUrl &&
          prev.width === width &&
          prev.height === height
        ) {
          return prev;
        }
        return { url: assets.screenshotUrl!, width, height };
      });
    },
    [assets.screenshotUrl]
  );

  // Determine exact auto-aspect frame dimensions from uploaded screenshot
  const naturalW =
    assets.screenshotWidth && assets.screenshotWidth > 0
      ? assets.screenshotWidth
      : measuredDims?.url === assets.screenshotUrl
        ? measuredDims.width
        : null;
  const naturalH =
    assets.screenshotHeight && assets.screenshotHeight > 0
      ? assets.screenshotHeight
      : measuredDims?.url === assets.screenshotUrl
        ? measuredDims.height
        : null;

  let frameW = boxWidth;
  let frameH = boxHeight;

  if (assets.screenshotUrl && naturalW && naturalH) {
    const ratio = naturalW / naturalH;
    if (bleedBottom) {
      frameW = boxWidth;
      frameH = Math.round(boxWidth / ratio);
    } else if (boxWidth / boxHeight > ratio) {
      frameH = boxHeight;
      frameW = Math.round(boxHeight * ratio);
    } else {
      frameW = boxWidth;
      frameH = Math.round(boxWidth / ratio);
    }
  }

  const offsetX = windowConfig.offsetX ?? 0;
  const offsetY = windowConfig.offsetY ?? 0;
  const scale = windowConfig.scale || 1;
  const isModified = offsetX !== 0 || offsetY !== 0 || Math.abs(scale - 1) > 0.005;

  // Keep UI chrome (handles & HUD) at crisp constant screen size regardless of canvas zoom
  const safeCombinedScale = Math.max(0.15, previewScale * scale);
  const chromeInvScale = 1 / safeCombinedScale;

  const handleMovePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!interactive || !onUpdateWindow || e.button !== 0) return;
    e.preventDefault();
    e.stopPropagation();

    const target = e.currentTarget;
    target.setPointerCapture(e.pointerId);
    setDragMode("move");

    const startClientX = e.clientX;
    const startClientY = e.clientY;
    const startOffsetX = offsetX;
    const startOffsetY = offsetY;

    const onPointerMove = (ev: PointerEvent) => {
      const dx = (ev.clientX - startClientX) / Math.max(0.1, previewScale);
      const dy = (ev.clientY - startClientY) / Math.max(0.1, previewScale);
      let nextX = Math.round(startOffsetX + dx);
      let nextY = Math.round(startOffsetY + dy);

      // Gentle magnetic snap back to 0 unless Alt is held
      if (!ev.altKey) {
        if (Math.abs(nextX) <= SNAP_THRESHOLD_PX) nextX = 0;
        if (Math.abs(nextY) <= SNAP_THRESHOLD_PX) nextY = 0;
      }

      onUpdateWindow({ offsetX: nextX, offsetY: nextY });
    };

    const onPointerUp = (ev: PointerEvent) => {
      target.releasePointerCapture(ev.pointerId);
      setDragMode("idle");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
  };

  const handleResizePointerDown =
    (corner: CornerHandle) => (e: React.PointerEvent<HTMLButtonElement>) => {
      if (!interactive || !onUpdateWindow || e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      const el = frameWrapperRef.current;
      if (!el) return;

      const target = e.currentTarget;
      target.setPointerCapture(e.pointerId);
      setDragMode("resize");

      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = bleedBottom ? rect.top : rect.top + rect.height / 2;
      const startDist = Math.max(
        20,
        Math.hypot(e.clientX - centerX, e.clientY - centerY)
      );
      const startScale = scale;

      const onPointerMove = (ev: PointerEvent) => {
        const currentDist = Math.max(
          10,
          Math.hypot(ev.clientX - centerX, ev.clientY - centerY)
        );
        const rawScale = startScale * (currentDist / startDist);
        const clamped = Math.min(1.8, Math.max(0.4, rawScale));
        // Snap gently to 1.00 when close
        const snapped =
          !ev.altKey && Math.abs(clamped - 1) <= 0.025
            ? 1
            : Number(clamped.toFixed(2));
        onUpdateWindow({ scale: snapped });
      };

      const onPointerUp = (ev: PointerEvent) => {
        target.releasePointerCapture(ev.pointerId);
        setDragMode("idle");
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerup", onPointerUp);
      };

      void corner;
      window.addEventListener("pointermove", onPointerMove);
      window.addEventListener("pointerup", onPointerUp);
    };

  const showChrome = interactive && (isHovered || dragMode !== "idle");

  const corners: {
    id: CornerHandle;
    posClass: string;
    cursorClass: string;
  }[] = [
    { id: "nw", posClass: "top-0 left-0 -translate-x-1/2 -translate-y-1/2", cursorClass: "cursor-nwse-resize" },
    { id: "ne", posClass: "top-0 right-0 translate-x-1/2 -translate-y-1/2", cursorClass: "cursor-nesw-resize" },
    { id: "sw", posClass: "bottom-0 left-0 -translate-x-1/2 translate-y-1/2", cursorClass: "cursor-nesw-resize" },
    { id: "se", posClass: "bottom-0 right-0 translate-x-1/2 translate-y-1/2", cursorClass: "cursor-nwse-resize" },
  ];

  return (
    <div
      ref={frameWrapperRef}
      onMouseEnter={() => interactive && setIsHovered(true)}
      onMouseLeave={() => interactive && setIsHovered(false)}
      onPointerDown={handleMovePointerDown}
      className={`relative shrink-0 ${
        interactive
          ? dragMode === "move"
            ? "cursor-grabbing"
            : "cursor-grab"
          : ""
      }`}
      style={{
        width: `${frameW}px`,
        height: `${frameH}px`,
        transform: tilt3D
          ? `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${scale}) perspective(1800px) rotateY(-11deg) rotateX(5deg) rotateZ(-1.5deg)`
          : `translate3d(${offsetX}px, ${offsetY}px, 0) scale(${scale})`,
        transformOrigin: bleedBottom ? "top center" : "center center",
        transformStyle: tilt3D ? "preserve-3d" : undefined,
      }}
    >
      <WindowsFrame
        cornerStyle={windowConfig.cornerStyle}
        shadowIntensity={windowConfig.shadowIntensity}
        screenshotUrl={assets.screenshotUrl}
        mockupVariant={assets.mockupVariant}
        onImageMeasured={handleImageMeasured}
        className="w-full h-full"
      />

      {/* Interactive Selection Outline, Corner Handles & Floating HUD (Preview Only) */}
      {showChrome && (
        <>
          <div
            className="pointer-events-none absolute inset-0 rounded-[10px]"
            style={{
              boxShadow: `inset 0 0 0 ${Math.max(1.5, 2 * chromeInvScale)}px rgba(59, 130, 246, 0.9)`,
            }}
          />

          {/* 4 Corner Resize Handles */}
          {corners.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-label={`缩放窗口 (${c.id})`}
              onPointerDown={handleResizePointerDown(c.id)}
              className={`absolute ${c.posClass} ${c.cursorClass} z-30 rounded-full bg-white border-2 border-blue-500 shadow-md hover:scale-125 transition-transform`}
              style={{
                width: `${13 * chromeInvScale}px`,
                height: `${13 * chromeInvScale}px`,
                borderWidth: `${2 * chromeInvScale}px`,
              }}
            />
          ))}

          {/* Floating Control Pill (anchored inside top edge so hover never breaks & never clips) */}
          <div
            className="absolute left-1/2 z-30 pointer-events-auto"
            style={{
              top: `${12 * chromeInvScale}px`,
              transform: `translateX(-50%) scale(${chromeInvScale})`,
              transformOrigin: "top center",
            }}
            onPointerDown={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#0f172a]/92 border border-blue-500/50 text-[11px] text-slate-100 shadow-xl whitespace-nowrap backdrop-blur-md">
              <Move className="w-3 h-3 text-blue-400 shrink-0" />
              <span className="font-mono">
                {dragMode !== "idle" || isModified
                  ? `X:${offsetX}  Y:${offsetY} · ${Math.round(scale * 100)}%`
                  : "拖拽移动 · 拖边角缩放"}
              </span>
              {isModified && onUpdateWindow && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateWindow({ offsetX: 0, offsetY: 0, scale: 1 });
                  }}
                  className="ml-0.5 pl-1.5 border-l border-slate-700 text-blue-300 hover:text-white flex items-center gap-1 cursor-pointer"
                  title="恢复默认位置与缩放"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>复位</span>
                </button>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
