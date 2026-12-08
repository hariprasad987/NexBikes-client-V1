"use client";

import { Button } from "@/components/ui/button/button";
import { referenceDashboardStats } from "@/features/dashboard/data";
import { fontClasses } from "@/styles/fonts";

import { DashboardReferenceIcon } from "../dashboard-reference-icon";
import { DashboardStats } from "../dashboard-stats/dashboard-stats";
import { GarageStatus } from "../garage-status/garage-status";
import { PerformanceTrend } from "../performance-trend/performance-trend";
import { QuickActions } from "../quick-actions/quick-actions";
import { RecentRides } from "../recent-rides/recent-rides";
import { UpcomingActions } from "../upcoming-actions/upcoming-actions";
import styles from "./dashboard-view.module.scss";

export function DashboardView() {
  return (
    <section className={styles.page} data-dashboard>
      <header className={styles.heading}>
        <div>
          <h1 className={fontClasses.display}>Good morning, Matteo</h1>
          <p>Here&apos;s what&apos;s happening with your bikes</p>
        </div>
        <div className={styles.sync}>
          <span>Last synced 2 min ago</span>
          <Button leadingIcon={<DashboardReferenceIcon name="refresh" />} variant="secondary" onClick={() => window.location.reload()}>Refresh</Button>
        </div>
      </header>
      <DashboardStats stats={referenceDashboardStats} />
      <div className={styles.columns}>
        <div className={styles.column}><GarageStatus /><PerformanceTrend /></div>
        <div className={styles.column}><UpcomingActions /><RecentRides /></div>
      </div>
      <QuickActions />
    </section>
  );
}
