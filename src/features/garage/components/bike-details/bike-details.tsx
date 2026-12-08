import { AnimatedText } from "@/components/ui/animated-value/animated-value";
import { BikeSpecIcon } from "@/features/garage/components/bike-spec-icon/bike-spec-icon";
import type { BikeDetail } from "@/features/garage/types";

import styles from "./bike-details.module.scss";

export function BikeDetails({ details }: { details: BikeDetail[] }) {
  return (
    <dl className={styles.details}>
      {details.map((detail) => (
        <div key={detail.label}>
          <dt>
            <BikeSpecIcon /> {detail.label}
          </dt>
          <dd>
            <AnimatedText value={detail.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
