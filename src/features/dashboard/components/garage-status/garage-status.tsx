import Link from "next/link";

import { BikeImage } from "@/components/ui/bike-image/bike-image";
import { ButtonLink } from "@/components/ui/button/button";
import { Card } from "@/components/ui/card/card";
import { InfoTooltip } from "@/components/ui/info-tooltip/info-tooltip";
import { referenceGarageBikes } from "@/features/dashboard/data";
import { fontClasses } from "@/styles/fonts";

import { DashboardReferenceIcon } from "../dashboard-reference-icon";
import styles from "./garage-status.module.scss";

const segmentCount = 32;

export function GarageStatus() {
  return (
    <Card className={styles.card}>
      <header>
        <h2>
          <DashboardReferenceIcon name="garage" />
          Garage Status
          <InfoTooltip id="dashboard-garage-info" label="More information about Garage Status" text="A quick view of your bikes and their current maintenance status." />
        </h2>
        <ButtonLink href="/garage" trailingIcon={<DashboardReferenceIcon name="viewArrow" />} variant="secondary">View All</ButtonLink>
      </header>
      <div className={styles.grid}>
        {referenceGarageBikes.map((bike) => (
          <article key={bike.id}>
            <Link aria-label={`View ${bike.name} in My Garage`} className={styles.bikeLink} href="/garage">
              <div className={styles.identity}>
                <BikeImage alt="" width={70} height={52} src={bike.image} />
                <div>
                  <strong>{bike.name}</strong>
                  <div aria-label={`Bike health ${bike.score}%`} className={styles.health}>
                    <span aria-hidden="true" className={styles.track}>
                      {Array.from({ length: segmentCount }, (_, index) => (
                        <span className={index < Math.round(segmentCount * bike.score / 100) ? styles.filled : ""} key={index} />
                      ))}
                    </span>
                    <b className={fontClasses.display}>{bike.score}%</b>
                  </div>
                </div>
              </div>
              <div className={bike.status === "All Good" ? styles.good : styles.soon}>
                <span><DashboardReferenceIcon name={bike.status === "All Good" ? "good" : "soon"} />{bike.status}</span>
                <DashboardReferenceIcon name="garageArrow" />
              </div>
            </Link>
          </article>
        ))}
      </div>
    </Card>
  );
}
