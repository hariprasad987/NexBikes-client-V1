import { ButtonLink } from "@/components/ui/button/button";
import { Card } from "@/components/ui/card/card";
import { Icon } from "@/components/ui/icon/icon";
import type { IconName } from "@/components/ui/icon/icon";
import type { PartCategory } from "@/features/garage/types";
import styles from "./parts-card.module.scss";

const icons: Record<string, IconName> = {
  "Fork Frame & Fit": "frame", "Brake & Rotors": "service", Wheels: "wheel",
  Cockpit: "bike", Drivetrain: "parts", "E-System": "refresh",
};

function CriticalTagIcon() {
  return <svg aria-hidden="true" width="14" height="13" viewBox="0 0 14 13" fill="none"><path d="M14 6.06177L10.5 12.1235H3.5L0 6.06177L3.5 0H10.5L14 6.06177Z" fill="currentColor"/><path d="M9.61829 3.07232C9.6185 3.07239 9.61868 3.07249 9.61905 3.07286L10.1449 3.59868C10.1452 3.59905 10.1453 3.59923 10.1454 3.59945C10.1455 3.59965 10.1455 3.59987 10.1454 3.60007C10.1453 3.60028 10.1452 3.60046 10.1449 3.60083L7.52258 6.22312L10.1449 8.84542C10.1452 8.84578 10.1453 8.84596 10.1454 8.84617C10.1455 8.84638 10.1455 8.8466 10.1454 8.84681C10.1453 8.84701 10.1452 8.84719 10.1449 8.84757L9.61905 9.37339C9.61868 9.37376 9.61851 9.37386 9.61829 9.37393C9.61808 9.374 9.61786 9.374 9.61766 9.37393C9.61745 9.37386 9.61727 9.37376 9.6169 9.37339L6.99461 6.7511L4.37232 9.37339C4.37195 9.37376 4.37177 9.37386 4.37156 9.37393C4.37135 9.37399 4.37113 9.37399 4.37092 9.37393C4.37072 9.37386 4.37054 9.37376 4.37016 9.37339L3.84434 8.84757C3.84397 8.84719 3.84387 8.84702 3.84381 8.8468C3.84373 8.8466 3.84373 8.84638 3.84381 8.84617C3.84387 8.84596 3.84397 8.84579 3.84434 8.84542L6.46663 6.22312L3.84434 3.60083C3.84397 3.60047 3.84387 3.60028 3.84381 3.60007C3.84374 3.59987 3.84374 3.59964 3.84381 3.59944C3.84387 3.59924 3.84397 3.59905 3.84434 3.59868L4.37016 3.07286C4.37054 3.07249 4.37071 3.07239 4.37093 3.07232C4.37113 3.07225 4.37136 3.07225 4.37156 3.07232C4.37177 3.07239 4.37194 3.07249 4.37232 3.07286L6.99461 5.69514L9.6169 3.07286C9.61727 3.07249 9.61745 3.07239 9.61766 3.07232C9.61787 3.07226 9.61809 3.07226 9.6183 3.07232H9.61829Z" fill="var(--color-white)" fillRule="evenodd" clipRule="evenodd"/></svg>;
}

function InspectTagIcon() {
  return <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M13.0666 11.7031L7.37906 1.85938C7.29429 1.71309 7.148 1.64062 7.00035 1.64062C6.85269 1.64062 6.70503 1.71309 6.62164 1.85938L0.934136 11.7031C0.765971 11.9957 0.976518 12.3594 1.31285 12.3594H12.6878C13.0242 12.3594 13.2347 11.9957 13.0666 11.7031ZM6.56285 5.6875C6.56285 5.62734 6.61206 5.57812 6.67222 5.57812H7.32847C7.38863 5.57812 7.43785 5.62734 7.43785 5.6875V8.20312C7.43785 8.26328 7.38863 8.3125 7.32847 8.3125H6.67222C6.61206 8.3125 6.56285 8.26328 6.56285 8.20312V5.6875ZM7.00035 10.5C6.82862 10.4965 6.6651 10.4258 6.54489 10.3031C6.42469 10.1804 6.35736 10.0155 6.35736 9.84375C6.35736 9.67199 6.42469 9.50706 6.54489 9.38438C6.6651 9.26169 6.82862 9.19101 7.00035 9.1875C7.17208 9.19101 7.33559 9.26169 7.4558 9.38438C7.57601 9.50706 7.64334 9.67199 7.64334 9.84375C7.64334 10.0155 7.57601 10.1804 7.4558 10.3031C7.33559 10.4258 7.17208 10.4965 7.00035 10.5Z" fill="currentColor"/></svg>;
}

function GoodTagIcon() {
  return <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2.75 8.75L6.25 12.25L13.25 4.75" stroke="var(--color-garage-category-good-icon)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function PartsCard({ categories, bikeId }: { categories: PartCategory[]; bikeId: string }) {
  return <Card className={styles.card}>
    <header className={styles.header}><h2>Bike Parts Categories</h2><ButtonLink href={`/bike-management?bike=${encodeURIComponent(bikeId)}`} variant="text">View all</ButtonLink></header>
    <div className={styles.grid}>{categories.map((category) => <article className={styles.category} key={category.name}>
      <Icon name={icons[category.name] ?? "parts"} size={28}/>
      <h3><strong>{category.name}</strong> <span>({String(category.parts ?? 0).padStart(2, "0")} Parts)</span></h3>
      <div className={styles.status}>
        {(category.critical ?? 0) > 0 && <span className={styles.critical}><CriticalTagIcon />{category.critical} Critical</span>}
        {(category.attention ?? 0) > 0 && <span className={styles.inspect}><InspectTagIcon />{category.attention} Inspect</span>}
        <span className={styles.good}><GoodTagIcon />{Math.max(0, (category.parts ?? 0) - (category.attention ?? 0) - (category.critical ?? 0))} Good</span>
      </div>
    </article>)}</div>
  </Card>;
}
