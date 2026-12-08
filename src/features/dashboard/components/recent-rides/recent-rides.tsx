import { Card } from "@/components/ui/card/card";
import { DashboardReferenceIcon } from "../dashboard-reference-icon";
import { InfoTooltip } from "@/components/ui/info-tooltip/info-tooltip";
import { referenceRides } from "@/features/dashboard/data";
import styles from "./recent-rides.module.scss";
export function RecentRides() { return <Card className={styles.card}><h2><DashboardReferenceIcon name="rides"/> Recent Rides <InfoTooltip id="dashboard-rides-info" label="More information about Recent Rides" text="Your latest recorded rides across all bikes." /></h2><div className={styles.table}><table><thead><tr><th>Name</th><th>Bike</th><th>Distance</th><th>Avg Speed</th><th>Duration</th><th>Date</th></tr></thead><tbody>{referenceRides.map((ride,index)=><tr key={index}><td>{ride.name}</td><td>{ride.bike}</td><td>{ride.distance}</td><td>{ride.speed}</td><td>{ride.duration}</td><td>{ride.date}</td></tr>)}</tbody></table></div></Card>; }
