import type { CSSProperties } from "react";
import type { HealthSummary } from "@/features/garage/types";
import { fontClasses } from "@/styles/fonts";
import styles from "./health-score.module.scss";

const segmentCount = 32;

export function HealthScore({ health }: { health: HealthSummary }) {
  const score = Math.min(100, Math.max(0, health.score));
  const filled = Math.round((score / 100) * segmentCount);

  return <div aria-label={`Bike health: ${score}%`} aria-valuemax={100} aria-valuemin={0} aria-valuenow={score} className={styles.health} role="progressbar">
    <div aria-hidden="true" className={styles.track}>
      {Array.from({ length: segmentCount }, (_, index) => <span className={index < filled ? styles.filled : styles.empty} key={index} />)}
      <strong className={`${styles.score} ${fontClasses.display}`} style={{ "--health-score-position": `${score}%` } as CSSProperties}>{health.score < 0 ? "N/A" : `${score}%`}</strong>
    </div>
  </div>;
}
