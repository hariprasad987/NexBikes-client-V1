import Image from "next/image";

import { ButtonLink } from "@/components/ui/button/button";
import { Card } from "@/components/ui/card/card";
import { Icon } from "@/components/ui/icon/icon";
import { InfoTooltip } from "@/components/ui/info-tooltip/info-tooltip";
import { referenceActions } from "@/features/dashboard/data";

import { DashboardReferenceIcon } from "../dashboard-reference-icon";
import styles from "./upcoming-actions.module.scss";

export function UpcomingActions() {
  return (
    <Card className={styles.card}>
      <header>
        <h2>
          <DashboardReferenceIcon name="actions" />
          Upcoming Actions
          <InfoTooltip id="dashboard-actions-info" label="More information about Upcoming Actions" text="Parts needing replacement or inspection soon." />
        </h2>
        <ButtonLink href="/bike-management" trailingIcon={<DashboardReferenceIcon name="viewArrow" />} variant="secondary">View All Actions (9)</ButtonLink>
      </header>
      <div className={styles.grid}>
        {referenceActions.map((action) => (
          <article className={styles.action} key={action.name}>
            <span className={styles.partIcon}>
              {action.imageExists ? <Image src={action.image} width={40} height={40} alt="" /> : <Icon name="parts" size={30} />}
            </span>
            <div className={styles.copy}>
              <strong>{action.name}</strong>
              <span>{action.model}</span>
              <small>{action.bike}</small>
            </div>
            <div className={action.status === "Critical" ? styles.critical : styles.warning}>
              <span className={styles.badge}>
                <DashboardReferenceIcon name={action.status === "Critical" ? "critical" : "warning"} />
                {action.status}
              </span>
              <small>{action.due}</small>
            </div>
          </article>
        ))}
      </div>
      <small className={styles.showing}>Showing 6 of 9 actions</small>
    </Card>
  );
}
