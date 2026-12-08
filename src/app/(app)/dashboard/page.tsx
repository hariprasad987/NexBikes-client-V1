import type { Metadata } from "next";

import { DashboardView } from "@/features/dashboard/components/dashboard-view/dashboard-view";

export const metadata: Metadata = {
  robots: { index: false, follow: false }, title: "Dashboard" };

export default function DashboardPage() {
  return <DashboardView />;
}
