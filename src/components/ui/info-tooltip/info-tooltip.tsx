"use client";

import { createPortal } from "react-dom";
import { useCallback, useEffect, useRef, useState } from "react";

import { fontClasses } from "@/styles/fonts";

import styles from "./info-tooltip.module.scss";

type InfoTooltipProps = {
  id: string;
  label: string;
  text: string;
};

type TooltipPosition = {
  left: number;
  maxHeight: number;
  top: number;
  width: number;
};

export function InfoTooltip({ id, label, text }: InfoTooltipProps) {
  const title = label.replace(/^More information about /, "").replace(/\s*\*$/, "");
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | null>(null);
  const [position, setPosition] = useState<TooltipPosition | null>(null);

  const updatePosition = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;

    const bounds = trigger.getBoundingClientRect();
    const width = Math.min(400, window.innerWidth - 32);
    const left = Math.max(16, Math.min(bounds.left + bounds.width / 2 - width / 2, window.innerWidth - width - 16));
    const below = bounds.bottom + 8;
    const above = bounds.top - 136;
    const top = below + 128 <= window.innerHeight - 16 ? below : above >= 16 ? above : 16;
    setPosition({ left, maxHeight: Math.max(80, window.innerHeight - top - 16), top, width });
  }, []);

  useEffect(() => {
    if (!position) return;
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);
    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [position, updatePosition]);

  useEffect(() => () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
  }, []);

  function cancelClose() {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  }

  function openTooltip() {
    cancelClose();
    updatePosition();
  }

  function scheduleClose() {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setPosition(null), 150);
  }

  return (
    <span className={styles.root}>
      <button
        aria-describedby={position ? id : undefined}
        aria-label={label}
        className={styles.trigger}
        onBlur={scheduleClose}
        onFocus={openTooltip}
        onKeyDown={(event) => { if (event.key === "Escape") setPosition(null); }}
        onMouseEnter={openTooltip}
        onMouseLeave={scheduleClose}
        ref={triggerRef}
        type="button"
      >
        <svg aria-hidden="true" height="14" viewBox="0 0 14 14" width="14" fill="none">
          <path d="M7 10.8888V5.44434M7 4.5v-1" stroke="currentColor" strokeWidth="1.18905" />
          <rect x="0.5" y="0.5" width="13" height="13" rx="3.5" stroke="currentColor" />
        </svg>
      </button>
      {position && createPortal(
        <span
          className={styles.tooltip}
          id={id}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
          role="tooltip"
          style={position}
        >
          <span className={styles.tooltipCopy}>
            <strong className={fontClasses.display}>{title}</strong>
            <span>{text}</span>
          </span>
        </span>,
        document.body,
      )}
    </span>
  );
}
