import { BikeImage } from "@/components/ui/bike-image/bike-image";
import { ButtonLink } from "@/components/ui/button/button";
import { Card } from "@/components/ui/card/card";
import { ProgressBar } from "@/components/ui/progress-bar/progress-bar";
import type { ManagedBike } from "@/features/garage/types";
import { fontClasses } from "@/styles/fonts";

import styles from "./bike-management-summary.module.scss";



export function BikeManagementSummary({ bike }: { bike: ManagedBike }) {
  return (
    <Card aria-labelledby="bike-management-heading" className={styles.summary}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <h1 className={fontClasses.display} id="bike-management-heading">BIKE MANAGEMENT</h1>
          <p>Find the best upgrade for your bike and improve performance, comfort and style</p>
        </div>

        <ButtonLink href="/garage" variant="secondary">Change bike</ButtonLink>
      </header>

      <div className={styles.bikePanel}>
        <div className={styles.bikeIdentity}>
          <div className={styles.bikeImage}>
            <BikeImage
              alt={`${bike.name}, ${bike.model}`}
              fill
              priority
              sizes="(max-width: 720px) 80vw, 15rem"
              src={bike.image}
            />
          </div>

          <div className={styles.bikeInformation}>
            <div className={styles.bikeName}>
              <h2 className={fontClasses.display}>{bike.name.toUpperCase()}</h2>
              <p>{bike.model}</p>
            </div>
            <dl className={styles.bikeDetails}>
              <div>
                <dt>Frame</dt>
                <dd>{bike.frame}</dd>
              </div>
              <div>
                <dt>Year</dt>
                <dd>{bike.year}</dd>
              </div>
              <div>
                <dt>Purchase Date</dt>
                <dd>{bike.groupset}</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className={styles.statsPanel}>
          <div className={styles.stats}>
            <div className={`${styles.stat} ${styles.healthStat}`}>
              <div className={styles.healthSummary}><span>Bike Health</span><ProgressBar label="Bike health" value={Math.max(0,bike.health)}/><strong className={fontClasses.display}>{bike.health < 0 ? "N/A" : `${bike.health}%`}</strong><span>{bike.healthStatus}</span></div>
            </div>

            <div className={styles.stat}>
              <span>Synced Apps</span>
              <strong>{bike.syncedApps}</strong>
            </div>
            <div className={styles.stat}>
              <span>Last Synced</span>
              <strong>{bike.lastSynced}</strong>
            </div>
            <div className={styles.stat}>
              <span>Total Distance</span>
              <strong>{bike.totalDistance}</strong>
            </div>
          </div>
          <ButtonLink className={styles.garageAction} href="/garage" variant="secondary">
            My Garage
          </ButtonLink>
        </div>
      </div>
    </Card>
  );
}
