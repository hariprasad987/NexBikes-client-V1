import { ButtonLink } from "@/components/ui/button/button";
import { Card } from "@/components/ui/card/card";
import { Icon } from "@/components/ui/icon/icon";
import { StatusPill } from "@/components/ui/status-pill/status-pill";
import type { PartCategory } from "@/features/garage/types";
import styles from "./parts-card.module.scss";
export function PartsCard({ categories, bikeId }: { categories: PartCategory[]; bikeId: string }) {
 return <Card className={styles.card}><header className={styles.header}><h2>Bike Parts Categories</h2><ButtonLink href={`/bike-management?bike=${encodeURIComponent(bikeId)}`} variant="text">View all</ButtonLink></header><div className={styles.grid}>{categories.map(category=><article className={styles.category} key={category.name}><Icon name="part-category" size={28}/><strong>{category.name} <span>({category.parts ?? "—"} Parts)</span></strong><div className={styles.status}>{(category.attention ?? 0)>0 && <StatusPill tone="warning">△ {category.attention} Inspect</StatusPill>}<StatusPill tone={category.parts === undefined ? "neutral" : "success"}>{category.parts === undefined ? "? Unknown" : `✓ ${Math.max(0,category.parts-(category.attention ?? 0))} Good`}</StatusPill></div></article>)}</div></Card>;
}
