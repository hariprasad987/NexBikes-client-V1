import Link from "next/link";
import type { Route } from "next";

import { Card } from "@/components/ui/card/card";
import { Icon } from "@/components/ui/icon/icon";
import { dashboardStats } from "@/features/dashboard/data";
import type { DashboardStat } from "@/features/dashboard/types";
import { fontClasses } from "@/styles/fonts";

import styles from "./dashboard-stats.module.scss";

export function DashboardStats({ stats = dashboardStats }: { stats?: DashboardStat[] }) {
  return (
    <aside aria-label="Bike statistics" className={styles.stats}>
      {stats.map((stat) => (
        <Card className={styles.stat} key={stat.label}>
          {stat.href ? (
            <Link className={styles.link} href={stat.href as Route}>
              <StatContent stat={stat} />
            </Link>
          ) : <div className={styles.link}><StatContent stat={stat} /></div>}
        </Card>
      ))}
    </aside>
  );
}
function StatContent({ stat }: { stat: DashboardStat }) {
  return <>
    <span aria-hidden="true" className={styles.icon}>
      {stat.href ? <span className={`${styles.glyph} ${styles[stat.icon]}`} /> : <Icon name={stat.icon} size={28} />}
    </span>
    <span className={styles.copy}>
      <strong className={fontClasses.display}>{stat.value}</strong>
      <span className={styles.label}>{stat.label}</span>
      {stat.unit && <span>{stat.unit}</span>}
    </span>
  </>;
}
