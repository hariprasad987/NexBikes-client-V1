import { AnimatedText } from "@/components/ui/animated-value/animated-value";
import { BikeImage } from "@/components/ui/bike-image/bike-image";
import { ButtonLink } from "@/components/ui/button/button";
import { Card } from "@/components/ui/card/card";
import { BikeDetails } from "@/features/garage/components/bike-details/bike-details";
import { BikeEditDialogTrigger } from "@/features/garage/components/bike-edit-dialog/bike-edit-dialog";
import { ConnectedApps } from "@/features/garage/components/connected-apps/connected-apps";
import { HealthScore } from "@/features/garage/components/health-score/health-score";
import { BikeSpecIcon } from "@/features/garage/components/bike-spec-icon/bike-spec-icon";
import type { Bike, ConnectedAppLinkProfile } from "@/features/garage/types";
import type { GaragePageBike } from "@/features/garage/data";
import { fontClasses } from "@/styles/fonts";

import styles from "./bike-overview.module.scss";

export function BikeOverview({
  bike,
  bikes,
  linkingProfiles,
}: {
  bike: GaragePageBike;
  bikes: Bike[];
  linkingProfiles: ConnectedAppLinkProfile[];
}) {
  return (
    <Card className={styles.overview}>
      <div className={styles.hero}>
        <header className={styles.header}>
          <div className={styles.summary}>
            <div className={styles.identity}>
              <h2 className={fontClasses.display} id={`${bike.id}-overview-heading`}>
                <AnimatedText value={bike.name.toUpperCase()} />
              </h2>
              <p>
                <AnimatedText value={bike.model} />
              </p>
            </div>

            {(bike.mileage || bike.hours) && <div className={styles.rideStats}>
              {bike.mileage && <span><svg aria-hidden="true" width="17" height="21" viewBox="0 0 17 21" fill="none"><path d="M11.5 8.5C11.5 10.1569 10.1569 11.5 8.5 11.5C6.84315 11.5 5.5 10.1569 5.5 8.5C5.5 6.84315 6.84315 5.5 8.5 5.5C10.1569 5.5 11.5 6.84315 11.5 8.5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/><path d="M8.5 0.5C6.37827 0.5 4.34344 1.34285 2.84315 2.84315C1.34285 4.34344 0.5 6.37827 0.5 8.5C0.5 10.392 0.902 11.63 2 13L8.5 20.5L15 13C16.098 11.63 16.5 10.392 16.5 8.5C16.5 6.37827 15.6571 4.34344 14.1569 2.84315C12.6566 1.34285 10.6217 0.5 8.5 0.5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/></svg>{bike.mileage}</span>}
              {bike.hours && <span><svg aria-hidden="true" width="21" height="21" viewBox="0 0 21 21" fill="none"><path d="M20.5 10.5C20.5 16.0228 16.0228 20.5 10.5 20.5C4.97715 20.5 0.5 16.0228 0.5 10.5C0.5 4.97715 4.97715 0.5 10.5 0.5C16.0228 0.5 20.5 4.97715 20.5 10.5Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.5 6.5V11.5L13 14" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"/></svg>{bike.hours}</span>}
            </div>}

          </div>

        </header>

        <div className={styles.bikeImage}>
          <BikeImage
            alt={`${bike.name}, ${bike.model}`}
            fill
            key={bike.id}
            sizes="(max-width: 900px) 90vw, 30rem"
            src={bike.image}
          />
        </div>
      </div>

      <div className={styles.information}>
        <HealthScore health={bike.health} />
          <div className={styles.actions}>
            <BikeEditDialogTrigger bike={bike} />
            <ButtonLink className={styles.modifierAction} href={`/garage/modifier?bike=${encodeURIComponent(bike.id)}`} leadingIcon={<BikeSpecIcon />} variant="secondary">
              Go to Bike Modifier
            </ButtonLink>
          </div>
        <BikeDetails details={bike.details} />
        <ConnectedApps
          apps={bike.connectedApps}
          bikes={bikes}
          linkingProfiles={linkingProfiles}
          selectedBikeId={bike.id}
        />
      </div>
    </Card>
  );
}
