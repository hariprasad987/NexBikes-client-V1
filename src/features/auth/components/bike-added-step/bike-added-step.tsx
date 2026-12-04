import { BikeImage } from "@/components/ui/bike-image/bike-image";
import { Button } from "@/components/ui/button/button";
import { Icon } from "@/components/ui/icon/icon";
import { fontClasses } from "@/styles/fonts";

import type { AddBikePayload, BikeOption } from "../../types";
import { OnboardingHeader } from "../onboarding-header/onboarding-header";

import styles from "./bike-added-step.module.scss";

type BikeAddedStepProps = {
  bike: BikeOption;
  details: AddBikePayload | null;
  onContinue: () => void;
  onAddAnotherBike: () => void;
};

export function BikeAddedStep({ bike, details, onContinue, onAddAnotherBike }: BikeAddedStepProps) {
  const bikeName = `${bike.brand} ${bike.model}`.trim();

  return (
    <section className={styles.step}>
      <OnboardingHeader
        description="Add your bikes to garage to get lorem ipsum details accurately"
        title="Add Your Bike"
      />

      <article className={styles.card}>
        <div className={styles.successBanner}>
          <span className={styles.successIcon}>
            <svg aria-hidden="true" width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="14" fill="var(--color-nex-olive)" />
              <path d="M8.90625 14.6362L12.0881 17.818L19.7244 10.1816" stroke="var(--color-onboarding-tick)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className={styles.successMessage}>
            <strong>Your bike has been successfully added to the Garage!</strong>
            <small>We’ve identified your bike and loaded key information.</small>
          </span>
        </div>

        <div className={styles.summary}>
          <div className={styles.imageFrame}>
            <BikeImage alt={bike.name} height={800} priority src={bike.image} width={1200} />
          </div>
          <div className={styles.details}>
            <div className={styles.identity}>
              <h2 className={fontClasses.display}>{bikeName}</h2>
              <ul className={styles.meta}>
                <li>
                  <Icon name="bike-meta-type" size={14} /> {bike.type}
                </li>
                <li>
                  <Icon name="bike-meta-material" size={12} /> {bike.material}
                </li>
              </ul>
            </div>
            <dl>
              <div>
                <dt>Model Year</dt>
                <dd>{details?.selectedYear ?? bike.year}</dd>
              </div>
              <div><dt>Series</dt><dd>{bike.series || "—"}</dd></div>
              <div><dt>Frame size</dt><dd>{bike.frameSize}</dd></div>
              <div><dt>Wheel size</dt><dd>{bike.wheelSize || "—"}</dd></div>
            </dl>
          </div>
        </div>
      </article>

      <nav aria-label="Bike added actions" className={styles.actions}>
        <Button className={styles.addAnother} onClick={onAddAnotherBike} variant="ghost">
          Add another bike <span className={styles.premiumBadge}>Premium</span>
        </Button>
        <Button className={styles.continue} onClick={onContinue}>Continue</Button>
      </nav>
    </section>
  );
}
