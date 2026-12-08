import Link from "next/link";
import styles from "./garage-breadcrumb.module.scss";
export function GarageBreadcrumb({ current }: { current: string }) {
  return <nav aria-label="Breadcrumb" className={styles.breadcrumb}><Link href="/garage">My garage</Link><span aria-hidden="true">›</span><strong aria-current="page">{current}</strong></nav>;
}
