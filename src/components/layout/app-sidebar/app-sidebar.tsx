"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Route } from "next";

import { LogoMark } from "@/components/brand/logo/logo";
import { Icon, type IconName } from "@/components/ui/icon/icon";

import styles from "./app-sidebar.module.scss";

const navigation: Array<{
  height: number;
  href: string;
  icon: IconName;
  label: string;
  width: number;
}> = [
  { label: "Dashboard", icon: "sidebar-dashboard", href: "/dashboard", width: 22, height: 22 },
  { label: "My Garage", icon: "sidebar-garage", href: "/garage", width: 22, height: 21 },
  { label: "Find Bike Parts", icon: "sidebar-search", href: "/parts-finder", width: 20, height: 20 },
  { label: "Bike Maintenance", icon: "sidebar-settings", href: "/maintenance", width: 20, height: 20 },
  { label: "Ride Logs", icon: "activity", href: "/ride-logs", width: 20, height: 20 },
];

type AppSidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
};

export function AppSidebar({ collapsed, onToggle }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={`${styles.sidebar} ${collapsed ? styles.collapsed : ""}`}
    >
      <button
        aria-controls="primary-navigation"
        aria-expanded={!collapsed}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className={styles.logoToggle}
        onClick={onToggle}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        type="button"
      >
        <span className={styles.logoFull}><LogoMark inverse size="wide" /></span>
        <span className={styles.logoCompact}><LogoMark compact inverse /></span>
      </button>
      <nav aria-label="Primary navigation" className={styles.navigation} id="primary-navigation">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              aria-current={isActive ? "page" : undefined}
              aria-label={item.label}
              className={isActive ? styles.active : ""}
              href={item.href as Route}
              key={item.label}
              prefetch={false}
              title={item.label}
            >
              {item.href === "/maintenance" || item.href === "/ride-logs" ? (
                <span aria-hidden="true" className={`${styles.customIcon} ${item.href === "/maintenance" ? styles.maintenanceIcon : styles.rideIcon}`} />
              ) : (
                <Icon height={item.height} name={item.icon} width={item.width} />
              )}
              <span className={styles.label}>{item.label}</span>
            </Link>
          );
        })}
      </nav>
      <Link aria-label="Support Tickets" className={styles.support} href={"/help" as Route} title="Support Tickets">
        <span aria-hidden="true" className={`${styles.customIcon} ${styles.supportIcon}`} />
        <span className={styles.supportCopy}>Support Tickets</span>
      </Link>
    </aside>
  );
}
