"use client";

import React, { useEffect, useRef, useState } from "react";
import { SlideConfig, SlideCopyConfig } from "@/types/schema";
import { DefaultAppLogo } from "../MockAppPreview";
import { TemplateThemeTokens } from "./types";

interface EditableTextProps {
  as?: "h1" | "p" | "span" | "div";
  value: string;
  onSave?: (nextValue: string) => void;
  interactive: boolean;
  multiline?: boolean;
  placeholder?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const EditableText: React.FC<EditableTextProps> = ({
  as = "div",
  value,
  onSave,
  interactive,
  multiline = false,
  placeholder = "双击输入文案",
  className = "",
  style,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isEditing) {
      setDraft(value);
    }
  }, [value, isEditing]);

  useEffect(() => {
    if (!isEditing) return;
    if (multiline && textareaRef.current) {
      const el = textareaRef.current;
      el.focus();
      el.select();
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    } else if (!multiline && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [isEditing, multiline]);

  const commit = () => {
    setIsEditing(false);
    if (draft !== value) {
      onSave?.(draft);
    }
  };

  const cancel = () => {
    setDraft(value);
    setIsEditing(false);
  };

  if (interactive && isEditing) {
    if (multiline) {
      return (
        <textarea
          ref={textareaRef}
          value={draft}
          rows={1}
          onChange={(e) => {
            setDraft(e.target.value);
            e.currentTarget.style.height = "auto";
            e.currentTarget.style.height = `${e.currentTarget.scrollHeight}px`;
          }}
          onBlur={commit}
          onKeyDown={(e) => {
            if (e.key === "Escape") {
              e.preventDefault();
              cancel();
            } else if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
              e.preventDefault();
              commit();
            }
          }}
          onPointerDown={(e) => e.stopPropagation()}
          placeholder={placeholder}
          className={`${className} w-full resize-none overflow-hidden bg-blue-500/15 ring-2 ring-blue-400/90 rounded-lg px-2 -mx-2 outline-none select-text`}
          style={{
            ...style,
            fontFamily: "inherit",
          }}
        />
      );
    }

    return (
      <input
        ref={inputRef}
        type="text"
        value={draft}
        size={Math.max(4, draft.length + 2)}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            e.preventDefault();
            cancel();
          } else if (e.key === "Enter") {
            e.preventDefault();
            commit();
          }
        }}
        onPointerDown={(e) => e.stopPropagation()}
        placeholder={placeholder}
        className={`${className} bg-blue-500/15 ring-2 ring-blue-400/90 rounded-lg px-2 -mx-2 outline-none select-text max-w-full`}
        style={{
          ...style,
          fontFamily: "inherit",
        }}
      />
    );
  }

  const Tag = as;
  const interactiveClasses = interactive
    ? "cursor-text transition-[outline] rounded-md hover:outline hover:outline-2 hover:outline-dashed hover:outline-blue-400/75 hover:outline-offset-4"
    : "";

  return (
    <Tag
      onDoubleClick={
        interactive && onSave
          ? (e) => {
              e.stopPropagation();
              setDraft(value);
              setIsEditing(true);
            }
          : undefined
      }
      title={interactive && onSave ? "双击直接编辑文本" : undefined}
      className={`${className} ${interactiveClasses}`}
      style={style}
    >
      {value || (interactive ? placeholder : "")}
    </Tag>
  );
};

interface BrandBadgeProps {
  slide: SlideConfig;
  tokens: TemplateThemeTokens;
  centered?: boolean;
  interactive?: boolean;
  onUpdateCopy?: (partial: Partial<SlideCopyConfig>) => void;
}

export const BrandBadge: React.FC<BrandBadgeProps> = ({
  slide,
  tokens,
  centered = false,
  interactive = false,
  onUpdateCopy,
}) => (
  <div
    className={`flex items-center gap-3.5 ${centered ? "justify-center" : ""}`}
  >
    {slide.assets.logoUrl ? (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={slide.assets.logoUrl}
        alt="App Logo"
        className="w-11 h-11 rounded-xl object-cover shadow-md"
      />
    ) : (
      <div className="shadow-md rounded-xl overflow-hidden">
        <DefaultAppLogo size={44} />
      </div>
    )}
    {slide.copy.badge.trim().length > 0 && (
      <EditableText
        as="span"
        value={slide.copy.badge}
        onSave={
          onUpdateCopy ? (next) => onUpdateCopy({ badge: next }) : undefined
        }
        interactive={interactive}
        placeholder="顶部角标"
        className="inline-flex items-center px-4 py-1.5 rounded-full text-[18px] font-semibold tracking-wide whitespace-nowrap shrink-0"
        style={{
          backgroundColor: tokens.badgeBg,
          border: `1px solid ${tokens.badgeBorder}`,
          color: tokens.primaryTextColor,
        }}
      />
    )}
  </div>
);

interface TagListProps {
  tags: string[];
  tokens: TemplateThemeTokens;
  centered?: boolean;
  interactive?: boolean;
  onUpdateCopy?: (partial: Partial<SlideCopyConfig>) => void;
}

export const TagList: React.FC<TagListProps> = ({
  tags,
  tokens,
  centered = false,
  interactive = false,
  onUpdateCopy,
}) => {
  const cleanTags = tags.filter((t) => t.trim().length > 0);
  if (cleanTags.length === 0) return null;

  const handleSaveTag = (idx: number, nextValue: string) => {
    if (!onUpdateCopy) return;
    const updated = [...cleanTags];
    const trimmed = nextValue.trim();
    if (trimmed) {
      updated[idx] = trimmed;
    } else {
      updated.splice(idx, 1);
    }
    onUpdateCopy({ tags: updated });
  };

  return (
    <div
      className={`flex flex-wrap gap-3 ${centered ? "justify-center" : ""}`}
    >
      {cleanTags.map((tag, idx) => (
        <EditableText
          key={`${tag}-${idx}`}
          as="span"
          value={tag}
          onSave={
            onUpdateCopy ? (next) => handleSaveTag(idx, next) : undefined
          }
          interactive={interactive}
          className="px-4 py-2 rounded-xl text-[17px] font-medium whitespace-nowrap"
          style={{
            backgroundColor: tokens.badgeBg,
            border: `1px solid ${tokens.badgeBorder}`,
            color: tokens.primaryTextColor,
          }}
        />
      ))}
    </div>
  );
};
