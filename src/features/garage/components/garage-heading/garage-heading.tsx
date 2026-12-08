import { ButtonLink } from "@/components/ui/button/button";
import { SearchField } from "@/components/ui/search-field/search-field";
import { fontClasses } from "@/styles/fonts";
import styles from "./garage-heading.module.scss";
export function GarageHeading({ archivedCount = 0, query = "", onSearch }: { archivedCount?: number; query?: string; onSearch?: (value:string)=>void }) {
 return <header className={styles.heading}><div className={styles.copy}><h1 className={fontClasses.display}>My Garage</h1></div><div className={styles.tools}><ButtonLink href="/garage/archived" variant="secondary">Archived bikes ({archivedCount})</ButtonLink><SearchField className={styles.search} label="Search your bikes" placeholder="Search your bike..." value={query} onChange={e=>onSearch?.(e.target.value)} /></div></header>;
}
