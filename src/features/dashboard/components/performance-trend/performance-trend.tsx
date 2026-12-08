"use client";

import { useRef, useState } from "react";

import { Button } from "@/components/ui/button/button";
import { Card } from "@/components/ui/card/card";
import { InfoTooltip } from "@/components/ui/info-tooltip/info-tooltip";
import { referenceMonthlyTrend, referenceYearlyTrend } from "@/features/dashboard/data";
import { fontClasses } from "@/styles/fonts";

import { DashboardReferenceIcon } from "../dashboard-reference-icon";
import styles from "./performance-trend.module.scss";

const formatValue = (value: number) => new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);

export function PerformanceTrend() {
  const [period, setPeriod] = useState<"monthly" | "yearly">("monthly");
  const [activeIndex, setActiveIndex] = useState(4);
  const [tooltipPosition, setTooltipPosition] = useState<{ left: number; top: number } | null>(null);
  const chartScrollRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const barRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const values = period === "monthly" ? referenceMonthlyTrend : referenceYearlyTrend;
  const maxDistance = Math.max(...values.map(({ distance }) => distance));
  const active = values[activeIndex];

  const positionTooltip = (index: number) => {
    const scroll = chartScrollRef.current;
    const bar = barRefs.current[index];
    const tooltip = tooltipRef.current;
    if (!scroll || !bar || !tooltip) return;

    const width = tooltip.offsetWidth;
    const height = tooltip.offsetHeight;
    const visibleLeft = scroll.scrollLeft;
    const visibleRight = visibleLeft + scroll.clientWidth;
    const gap = 12;
    const edge = 8;
    const barLeft = bar.offsetLeft;
    const barRight = barLeft + bar.offsetWidth;
    const right = barRight + gap;
    const left = barLeft - width - gap;
    const preferredLeft = right + width + edge <= visibleRight ? right : left;
    const clampedLeft = Math.max(visibleLeft + edge, Math.min(preferredLeft, visibleRight - width - edge));
    const barTop = bar.querySelector(`.${styles.bar}`)?.getBoundingClientRect().top ?? bar.getBoundingClientRect().top;
    const chartTop = scroll.firstElementChild?.getBoundingClientRect().top ?? scroll.getBoundingClientRect().top;
    const top = Math.max(4, Math.min(barTop - chartTop, scroll.clientHeight - height - 4));

    setTooltipPosition({ left: clampedLeft, top });
  };

  const activateBar = (index: number) => {
    setActiveIndex(index);
    positionTooltip(index);
  };

  const changePeriod = (nextPeriod: "monthly" | "yearly") => {
    setPeriod(nextPeriod);
    const nextIndex = nextPeriod === "monthly" ? 4 : 11;
    setActiveIndex(nextIndex);
    if (chartScrollRef.current) chartScrollRef.current.scrollLeft = nextPeriod === "yearly" ? chartScrollRef.current.scrollWidth : 0;
    requestAnimationFrame(() => positionTooltip(nextIndex));
  };

  return (
    <Card className={styles.card}>
      <header>
        <h2>
          <DashboardReferenceIcon name="trend" />
          Performance Trend
          <InfoTooltip id="dashboard-performance-info" label="More information about Performance Trend" text="Distance and elevation from your recorded rides." />
        </h2>
        <div aria-label="Performance trend period" className={styles.switch} role="group">
          <Button aria-pressed={period === "monthly"} onClick={() => changePeriod("monthly")} variant={period === "monthly" ? "primary" : "text"}>Monthly</Button>
          <Button aria-pressed={period === "yearly"} onClick={() => changePeriod("yearly")} variant={period === "yearly" ? "primary" : "text"}>Yearly</Button>
        </div>
      </header>
      <dl>
        <div><dt>YTD Total Distance</dt><dd className={fontClasses.display}>1,248.8 <small>mi</small></dd></div>
        <div><dt>Total Elevation</dt><dd className={fontClasses.display}>14,820 <small>m</small></dd></div>
        <div><dt>Best Month</dt><dd className={fontClasses.display}>97.84 <small>mi</small></dd></div>
      </dl>
      <div className={styles.chartScroll} onScroll={() => positionTooltip(activeIndex)} ref={chartScrollRef}>
        <div aria-label={`${period === "monthly" ? "Monthly" : "Yearly"} distance and elevation trend`} className={styles.chart} role="group">
          <div className={styles.plot}>
            {values.map((entry, index) => (
              <button
                aria-label={`${entry.title}: ${formatValue(entry.distance)} miles, ${formatValue(entry.elevation)} meters elevation`}
                className={styles.column}
                key={entry.label}
                onFocus={() => activateBar(index)}
                onMouseEnter={() => activateBar(index)}
                ref={(element) => { barRefs.current[index] = element; }}
                type="button"
              >
                <span className={`${styles.bar} ${index === activeIndex ? styles.highlight : ""}`} style={{ height: `${Math.max(12, entry.distance / maxDistance * 96)}%` }} />
                <span className={`${styles.month} ${index === activeIndex ? styles.active : ""}`}>{entry.label}</span>
              </button>
            ))}
          </div>
          <div className={styles.tooltip} aria-hidden="true" ref={tooltipRef} style={tooltipPosition ?? undefined}>
            <strong><span className={styles.dot} />{active.title}</strong>
            <hr />
            <p>Distance <b>{formatValue(active.distance)} mi</b></p>
            <p>Elevation <b>{formatValue(active.elevation)} m</b></p>
          </div>
        </div>
      </div>
    </Card>
  );
}
