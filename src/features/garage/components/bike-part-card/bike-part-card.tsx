import Image from "next/image";
import { Card } from "@/components/ui/card/card";
import { Icon } from "@/components/ui/icon/icon";
import { ProgressBar } from "@/components/ui/progress-bar/progress-bar";
import { StatusPill } from "@/components/ui/status-pill/status-pill";
import type { ManagedBikePart } from "@/features/garage/types";
import { fontClasses } from "@/styles/fonts";
import styles from "./bike-part-card.module.scss";
export function BikePartCard({onSelect,part}:{onSelect:(part:ManagedBikePart)=>void;part:ManagedBikePart}) {
 const unknown=part.health<0,critical=!unknown&&part.health<40,warning=!unknown&&part.health>=40&&part.health<70;
 const status=unknown?"Unknown":critical?"Critical":warning?"Warning":"Good";
 return <Card className={`${styles.card} ${critical?styles.critical:warning?styles.warning:unknown?styles.unknown:styles.good}`}><button className={styles.openButton} type="button" aria-label={`View details for ${part.details.displayName}`} onClick={()=>onSelect(part)}/><div className={styles.top}><div className={styles.visual}>{part.visual.kind==="image"?<Image alt="" fill sizes="64px" src={part.visual.src}/>:<Icon name={part.visual.name} size={48}/>}</div><div className={styles.identity}><h3>{part.details.displayName || part.name}</h3><div className={styles.score}><ProgressBar label={`${part.name} health`} value={Math.max(0,part.health)}/><strong className={fontClasses.display}>{unknown?"N/A":`${part.health}%`}</strong></div></div><span aria-hidden="true">›</span></div><p className={styles.model}>{part.name === part.details.displayName ? part.model : `${part.name} ${part.model}`}</p><div className={styles.status}><StatusPill tone={unknown?"neutral":critical?"danger":warning?"warning":"success"}>{unknown?"? ":critical?"◈ ":warning?"△ ":"✓ "}{status}</StatusPill><strong>{unknown?"Inspection Recommended":critical?"Overdue":warning?"Service due soon":"No Action Currently Due"}</strong></div><p className={styles.description}>{unknown?"Add an inspection record to start tracking the component health.":critical?"Replace before your next ride. Inspect this component before further use.":warning?"Inspection recommended based on usage and the last inspection.":"No action needed. Your next service is on track."}</p><footer>{unknown?"No service record, no data available":`Last serviced ${part.details.lastMaintenance}`}</footer></Card>;
}
