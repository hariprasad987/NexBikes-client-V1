import { Card } from "@/components/ui/card/card";
import type { RideUsage } from "@/features/garage/types";
import { fontClasses } from "@/styles/fonts";
import styles from "./ride-usage-card.module.scss";
export function RideUsageCard({usage}:{usage:RideUsage}) {
 const format = (date: string) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`));
 return <Card className={styles.card}><header className={styles.header}><div><h2>Ride Usage</h2><p>Yearly activity metric mapping</p></div><span className={styles.range}>{format(usage.dateStart)} - {format(usage.dateEnd)} <span aria-hidden="true">▣</span></span></header><dl className={styles.metrics}>{usage.metrics.map(metric=><div key={metric.label}><dt>{metric.label}</dt><dd className={fontClasses.display}>{metric.value}</dd></div>)}</dl><div className={styles.chart} aria-label={usage.chartTitle}>{usage.chartValues.map((value,index)=><div className={styles.column} key={index}><div className={styles.bar} style={{height:`${Math.max(2,value/usage.axisMaximum*100)}%`}} title={`${usage.chartLabels[index] ?? "Ride"}: ${value.toFixed(1)} mi`}/><span>{usage.chartLabels[index] ?? ""}</span></div>)}</div></Card>;
}
