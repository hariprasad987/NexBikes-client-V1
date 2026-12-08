"use client";

import type { ReactNode } from "react";
import { useState } from "react";

import { AppHeader } from "@/components/layout/app-header/app-header";
import { AppSidebar } from "@/components/layout/app-sidebar/app-sidebar";
import { AuthGate } from "@/components/layout/auth-gate/auth-gate";

import styles from "./app-shell.module.scss";

export function AppShell({ children }: Readonly<{ children: ReactNode }>) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  function toggleSidebar() {
    setIsSidebarCollapsed((collapsed) => !collapsed);
  }

  return (
    <AuthGate>
      <div className={`${styles.shell} ${isSidebarCollapsed ? styles.sidebarCollapsed : ""}`}>
        <AppSidebar
          collapsed={isSidebarCollapsed}
          onToggle={toggleSidebar}
        />
        <button
          aria-expanded={!isSidebarCollapsed}
          aria-label={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={`${styles.sidebarEdgeToggle} ${isSidebarCollapsed ? styles.sidebarEdgeToggleCollapsed : ""}`}
          onClick={toggleSidebar}
          title={isSidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          type="button"
        >
          <svg aria-hidden="true" width="9" height="14" viewBox="0 0 9 14" fill="none"><path d="M7.5 1.5 2 7l5.5 5.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </button>
        <div className={styles.content}>
          <AppHeader />
          <main className={styles.main}>{children}</main>
        </div>
      </div>
    </AuthGate>
  );
}
