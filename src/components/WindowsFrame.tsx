"use client";

import React, { useEffect, useState } from "react";
import {
  MockupVariant,
  WindowCornerStyle,
  WindowShadowIntensity,
} from "@/types/schema";
import { MockAppPreview } from "./MockAppPreview";

export interface WindowsFrameProps {
  cornerStyle: WindowCornerStyle;
  shadowIntensity: WindowShadowIntensity;
  screenshotUrl: string | null;
  mockupVariant: MockupVariant;
  onImageMeasured?: (width: number, height: number) => void;
  className?: string;
  style?: React.CSSProperties;
}

interface DetectedTheme {
  isDark: boolean;
  surfaceColor: string;
}

const SHADOW_MAP: Record<
  WindowShadowIntensity,
  { dark: string; light: string }
> = {
  none: {
    dark: "none",
    light: "none",
  },
  soft: {
    dark: "0 18px 42px -12px rgba(0, 0, 0, 0.55), 0 6px 16px -6px rgba(0, 0, 0, 0.4)",
    light:
      "0 18px 42px -12px rgba(15, 23, 42, 0.22), 0 6px 16px -6px rgba(15, 23, 42, 0.12)",
  },
  elevated: {
    dark: "0 40px 90px -18px rgba(0, 0, 0, 0.72), 0 18px 36px -12px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.08)",
    light:
      "0 40px 90px -18px rgba(15, 23, 42, 0.34), 0 16px 34px -10px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(15, 23, 42, 0.06)",
  },
};

function getDefaultMockupTheme(variant: MockupVariant): DetectedTheme {
  if (variant === "command") {
    return { isDark: false, surfaceColor: "#f8fafc" };
  }
  return { isDark: true, surfaceColor: "#181b22" };
}

/**
 * Samples the top edge pixels of an uploaded screenshot
 * to automatically match the window frame's surface color, DWM border, and shadow tone.
 */
function detectScreenshotTheme(
  url: string
): Promise<{ theme: DetectedTheme; width: number; height: number } | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const width = img.naturalWidth;
      const height = img.naturalHeight;
      try {
        const size = 16;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve({
            theme: { isDark: true, surfaceColor: "#181b22" },
            width,
            height,
          });
          return;
        }
        ctx.drawImage(img, 0, 0, size, size);
        const { data } = ctx.getImageData(0, 0, size, size);

        let topR = 0;
        let topG = 0;
        let topB = 0;
        const topCount = size * 2;
        for (let i = 0; i < topCount; i++) {
          const idx = i * 4;
          topR += data[idx];
          topG += data[idx + 1];
          topB += data[idx + 2];
        }
        const avgR = Math.round(topR / topCount);
        const avgG = Math.round(topG / topCount);
        const avgB = Math.round(topB / topCount);

        const luminance = (0.299 * avgR + 0.587 * avgG + 0.114 * avgB) / 255;
        resolve({
          theme: {
            isDark: luminance < 0.55,
            surfaceColor: `rgb(${avgR}, ${avgG}, ${avgB})`,
          },
          width,
          height,
        });
      } catch {
        resolve({
          theme: { isDark: true, surfaceColor: "#181b22" },
          width,
          height,
        });
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

export const WindowsFrame: React.FC<WindowsFrameProps> = ({
  cornerStyle,
  shadowIntensity,
  screenshotUrl,
  mockupVariant,
  onImageMeasured,
  className = "",
  style,
}) => {
  const [detected, setDetected] = useState<DetectedTheme | null>(null);

  useEffect(() => {
    if (!screenshotUrl) {
      setDetected(null);
      return;
    }
    let cancelled = false;
    void detectScreenshotTheme(screenshotUrl).then((res) => {
      if (!cancelled && res) {
        setDetected(res.theme);
        if (res.width > 0 && res.height > 0) {
          onImageMeasured?.(res.width, res.height);
        }
      }
    });
    return () => {
      cancelled = true;
    };
  }, [screenshotUrl, onImageMeasured]);

  const activeTheme = screenshotUrl
    ? (detected ?? { isDark: true, surfaceColor: "#181b22" })
    : getDefaultMockupTheme(mockupVariant);

  const { isDark, surfaceColor } = activeTheme;
  const borderRadius = cornerStyle === "rounded" ? "10px" : "0px";

  const dwmBorderColor = isDark
    ? "rgba(255, 255, 255, 0.16)"
    : "rgba(15, 23, 42, 0.14)";

  return (
    <div
      className={`relative flex flex-col overflow-hidden ${className}`}
      style={{
        borderRadius,
        backgroundColor: surfaceColor,
        border: `1px solid ${dwmBorderColor}`,
        boxShadow: SHADOW_MAP[shadowIntensity][isDark ? "dark" : "light"],
        ...style,
      }}
    >
      {/* Top 1px DWM Inner Specular Highlight */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[1px] z-20"
        style={{
          background: isDark
            ? "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%)"
            : "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.95) 50%, transparent 100%)",
        }}
      />

      {/* Window Content Viewport */}
      <div
        className="relative flex-1 w-full min-h-0 overflow-hidden"
        style={{ backgroundColor: surfaceColor }}
      >
        {screenshotUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={screenshotUrl}
            alt="Application Screenshot"
            draggable={false}
            className="w-full h-full object-cover object-top block pointer-events-none select-none"
          />
        ) : (
          <MockAppPreview variant={mockupVariant} />
        )}
      </div>
    </div>
  );
};
