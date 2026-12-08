import dashboardData from "./data.json";
import type { IconName } from "@/components/ui/icon/icon";
import type { DashboardStat, DashboardUpdate, UpcomingMaintenanceItem } from "./types";

export const featuredBike = {
  ...dashboardData.featuredBike,
  metadata: dashboardData.featuredBike.metadata.map((item) => ({ ...item, icon: item.icon as IconName })),
};

function parseStat(stat: { icon: string; label: string; value: string; unit?: string; href?: string }): DashboardStat {
  return { ...stat, icon: stat.icon as IconName };
}

export const dashboardStats: DashboardStat[] = dashboardData.dashboardStats.map(parseStat);
export const upcomingMaintenance: UpcomingMaintenanceItem[] = dashboardData.upcomingMaintenance;
export const dashboardUpdates: DashboardUpdate[] = dashboardData.dashboardUpdates;
export const referenceDashboardStats: DashboardStat[] = dashboardData.referenceDashboardStats.map(parseStat);
export const referenceGarageBikes = dashboardData.referenceGarageBikes;
export const referenceActions = dashboardData.referenceActions;
export const referenceRides = dashboardData.referenceRides;
export const referenceMonthlyTrend = dashboardData.referenceMonthlyTrend;
export const referenceYearlyTrend = dashboardData.referenceYearlyTrend;
