import { ProgressBar } from "@/components/ui/progress-bar/progress-bar";
import type { HealthSummary } from "@/features/garage/types";
import { fontClasses } from "@/styles/fonts";
import styles from "./health-score.module.scss";
export function HealthScore({ health }: { health: HealthSummary }) { return <div className={styles.health}><strong className={fontClasses.display}>{health.score < 0 ? "N/A" : `${health.score}%`}</strong><ProgressBar className={styles.bar} label="Bike health" value={Math.max(0,health.score)} /></div>; }
