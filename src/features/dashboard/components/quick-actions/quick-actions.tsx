"use client";

import Link from "next/link";
import type { Route } from "next";
import { useEffect, useRef, useState } from "react";

import styles from "./quick-actions.module.scss";

const quickActions = [
  { label: "Add bike", href: "/garage/add", icon: styles.bike, position: styles.top },
  { label: "Log ride", href: "/ride-logs", icon: styles.ride, position: styles.middle },
  { label: "Log inspection", href: "/maintenance", icon: styles.tools, position: styles.bottom },
] as const;

export function QuickActions() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button aria-label="Close quick actions" className={`${styles.backdrop} ${open ? styles.backdropOpen : ""}`} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} type="button" />
      <div className={styles.menuViewport}>
        <nav aria-hidden={!open} aria-label="Quick actions" className={`${styles.wheel} ${open ? styles.wheelOpen : ""}`} id="dashboard-quick-actions">
          <svg aria-hidden="true" className={styles.sectors} viewBox="0 0 500 500" fill="none">
            <path className={styles.centerDisc} d="M250 112.5 A137.5 137.5 0 0 0 250 387.5 Z" />
            <a href={quickActions[0].href} tabIndex={-1}><path className={styles.sectorTop} d="M250 1 A249 249 0 0 0 18.9 157.2 L122.5 198.5 A137.5 137.5 0 0 1 250 112.5 Z" /></a>
            <a href={quickActions[1].href} tabIndex={-1}><path className={styles.sectorMiddle} d="M18.9 157.2 A249 249 0 0 0 36.3 377.8 L132.1 320.6 A137.5 137.5 0 0 1 122.5 198.5 Z" /></a>
            <a href={quickActions[2].href} tabIndex={-1}><path className={styles.sectorBottom} d="M36.3 377.8 A249 249 0 0 0 250 499 L250 387.5 A137.5 137.5 0 0 1 132.1 320.6 Z" /></a>
          </svg>
          {quickActions.map((action) => (
            <Link className={`${styles.action} ${action.position}`} href={action.href as Route} key={action.label} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}>
              <span aria-hidden="true" className={`${styles.menuIcon} ${action.icon}`} />
              <span>{action.label}</span>
            </Link>
          ))}
        </nav>
      </div>
      <button
        aria-controls="dashboard-quick-actions"
        aria-expanded={open}
        aria-label={open ? "Close quick actions" : "Open quick actions"}
        className={`${styles.toggle} ${open ? styles.toggleOpen : ""}`}
        onClick={() => setOpen((current) => !current)}
        ref={toggleRef}
        type="button"
      >
        <svg aria-hidden="true" className={styles.plus} width="35" height="35" viewBox="0 0 35 35" fill="none"><path d="M34.9993 15.9025C34.9998 15.9033 35 15.9042 35 15.9064L35 19.0934C35 19.0957 34.9998 19.0965 34.9993 19.0973C34.9989 19.0982 34.9983 19.0989 34.9974 19.0992C34.9966 19.0997 34.9958 19.0999 34.9935 19.0999L19.1 19.0999V34.9934C19.1 34.9956 19.0998 34.9965 19.0993 34.9973C19.0989 34.9982 19.0982 34.9988 19.0974 34.9993C19.0966 34.9997 19.0957 34.9999 19.0935 34.9999H15.9065C15.9043 34.9999 15.9034 34.9997 15.9026 34.9992C15.9017 34.9988 15.9011 34.9982 15.9007 34.9973C15.9002 34.9965 15.9 34.9957 15.9 34.9934V19.0999L0.00650845 19.0999C0.00427214 19.0999 0.00341639 19.0997 0.00258829 19.0992C0.00176525 19.0988 0.00109191 19.0981 0.000654592 19.0973C0.000239698 19.0965 -8.96833e-06 19.0957 -9.97986e-06 19.0934L-1.02439e-05 15.9064C-9.81234e-06 15.9042 0.000212187 15.9033 0.000682397 15.9025C0.00107129 15.9016 0.00174564 15.901 0.00258676 15.9006C0.00341535 15.9001 0.00424533 15.8999 0.00650937 15.8999L15.9 15.8999L15.9 0.00642542C15.9 0.00418819 15.9002 0.00333191 15.9007 0.00250332C15.9011 0.00168099 15.9018 0.00100765 15.9026 0.000569624C15.9034 0.000155216 15.9043 -9.29147e-05 15.9065 -9.30091e-05H19.0935C19.0957 -9.29147e-05 19.0966 0.000127736 19.0974 0.000597441C19.0983 0.000986499 19.0989 0.00166203 19.0993 0.00250332C19.0998 0.00333191 19.1 0.00416055 19.1 0.00642542L19.1 15.8999L34.9935 15.8999C34.9957 15.8999 34.9966 15.9001 34.9974 15.9006C34.9982 15.901 34.9989 15.9017 34.9993 15.9025Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/></svg>
        <svg aria-hidden="true" className={styles.close} width="27" height="27" viewBox="0 0 27 27" fill="none"><path d="M24.748 0.000239833C24.7489 0.000513271 24.7497 0.000943182 24.7513 0.00254474L27.0048 2.25606C27.0064 2.25766 27.0068 2.2584 27.0071 2.25934C27.0074 2.26021 27.0074 2.26117 27.0071 2.26204C27.0068 2.26294 27.0064 2.26368 27.0048 2.26528L15.7664 13.5037L27.0048 24.7421C27.0064 24.7436 27.0068 24.7444 27.0071 24.7453C27.0074 24.7462 27.0074 24.7472 27.0071 24.7481C27.0068 24.7489 27.0064 24.7497 27.0048 24.7513L24.7513 27.0048C24.7497 27.0064 24.749 27.0068 24.748 27.0071C24.7471 27.0074 24.7462 27.0074 24.7453 27.0071C24.7444 27.0068 24.7437 27.0064 24.7421 27.0048L13.5037 15.7664L2.26528 27.0048C2.26372 27.0064 2.26294 27.0068 2.26204 27.0071C2.26115 27.0074 2.26019 27.0074 2.2593 27.0071C2.25844 27.0068 2.25766 27.0064 2.25606 27.0048L0.00254474 24.7513C0.000943182 24.7497 0.000513271 24.749 0.000239833 24.748C-7.99444e-05 24.7471 -7.99444e-05 24.7462 0.000239833 24.7453C0.000513271 24.7444 0.000943182 24.7437 0.00254474 24.7421L11.2409 13.5037L0.00254474 2.26528C0.000943182 2.26372 0.000513271 2.26294 0.000239833 2.26204C-3.19166e-05 2.26115 -3.19166e-05 2.26019 0.000239833 2.2593C0.000513271 2.25844 0.000943182 2.25766 0.00254474 2.25606L2.25606 0.00254474C2.25766 0.000943182 2.2584 0.000513271 2.25934 0.000239833C2.26021 -7.99444e-05 2.26117 -7.99444e-05 2.26204 0.000239833C2.26294 0.000513271 2.26368 0.000943182 2.26528 0.00254474L13.5037 11.2409L24.7421 0.00254474C24.7436 0.000943182 24.7444 0.000513271 24.7453 0.000239833C24.7462 -3.19166e-05 24.7472 -3.19166e-05 24.7481 0.000239833H24.748Z" fillRule="evenodd" clipRule="evenodd" fill="currentColor"/></svg>
      </button>
    </>
  );
}
