"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Route } from "next";
import { BikeImage } from "@/components/ui/bike-image/bike-image";
import { Icon } from "@/components/ui/icon/icon";
import { BikeCardMenu, type BikeCardAction } from "@/features/garage/components/bike-card-menu/bike-card-menu";
import type { GaragePageBike } from "@/features/garage/data";
import { fontClasses } from "@/styles/fonts";
import styles from "./bike-selector.module.scss";

type Props = { bikes: GaragePageBike[]; onSelect: (id: string) => void; onMenuAction: (id: string, action: BikeCardAction) => void; selectedBikeId: string };

function CriticalIcon() {
  return <svg aria-hidden="true" width="14" height="13" viewBox="0 0 14 13" fill="none"><path d="M14 6.06177L10.5 12.1235H3.5L0 6.06177L3.5 0H10.5L14 6.06177Z" fill="currentColor"/><path d="M4.4 3.5L9.6 8.7M9.6 3.5L4.4 8.7" stroke="var(--color-white)" strokeWidth="1.2" strokeLinecap="round"/></svg>;
}

function InspectIcon() {
  return <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M13.0666 11.7031L7.37906 1.85938C7.29429 1.71309 7.148 1.64062 7.00035 1.64062C6.85269 1.64062 6.70503 1.71309 6.62164 1.85938L0.934136 11.7031C0.765971 11.9957 0.976518 12.3594 1.31285 12.3594H12.6878C13.0242 12.3594 13.2347 11.9957 13.0666 11.7031ZM6.56285 5.6875C6.56285 5.62734 6.61206 5.57812 6.67222 5.57812H7.32847C7.38863 5.57812 7.43785 5.62734 7.43785 5.6875V8.20312C7.43785 8.26328 7.38863 8.3125 7.32847 8.3125H6.67222C6.61206 8.3125 6.56285 8.26328 6.56285 8.20312V5.6875ZM7.00035 10.5C6.82862 10.4965 6.6651 10.4258 6.54489 10.3031C6.42469 10.1804 6.35736 10.0155 6.35736 9.84375C6.35736 9.67199 6.42469 9.50706 6.54489 9.38438C6.6651 9.26169 6.82862 9.19101 7.00035 9.1875C7.17208 9.19101 7.33559 9.26169 7.4558 9.38438C7.57601 9.50706 7.64334 9.67199 7.64334 9.84375C7.64334 10.0155 7.57601 10.1804 7.4558 10.3031C7.33559 10.4258 7.17208 10.4965 7.00035 10.5Z" fill="currentColor"/></svg>;
}

export function BikeSelector({ bikes, onSelect, onMenuAction, selectedBikeId }: Props) {
  const trackRef = useRef<HTMLElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollControls = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollLeft(track.scrollLeft > 1);
    setCanScrollRight(track.scrollLeft + track.clientWidth < track.scrollWidth - 1);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const observer = new ResizeObserver(updateScrollControls);
    observer.observe(track);
    requestAnimationFrame(updateScrollControls);
    return () => observer.disconnect();
  }, [bikes.length, updateScrollControls]);

  function scrollCards(direction: -1 | 1) {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * Math.max(240, track.clientWidth * 0.7), behavior: "smooth" });
  }

  return <div className={styles.carousel}>
    <section aria-label="Your bikes" className={styles.selector} onScroll={updateScrollControls} ref={trackRef} tabIndex={0}>
    {bikes.map((bike) => <article className={styles.bikeCard} key={bike.id}>
      <button aria-pressed={bike.id === selectedBikeId} className={styles.selectBike} onClick={() => onSelect(bike.id)} type="button">
        <span className={`${styles.name} ${bike.primary ? styles.nameWithPrimary : ""} ${fontClasses.display}`}>{bike.name.toUpperCase()}</span>
        <span className={styles.model}>{bike.model}</span>
        <span className={styles.image}><BikeImage alt="" fill sizes="(max-width: 640px) 80vw, 300px" src={bike.image}/></span>
        <span className={styles.badges}>{bike.criticalCount > 0 && <span className={styles.critical}><CriticalIcon />{bike.criticalCount} Critical</span>}{bike.inspectCount > 0 && <span className={styles.inspect}><InspectIcon />{bike.inspectCount} Inspect</span>}{bike.criticalCount === 0 && bike.inspectCount === 0 && <span className={styles.good}><svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="m2 7 3 3 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>All Good</span>}</span>
      </button>
      <div className={styles.cardControls}>{bike.primary && <span className={styles.primary}>Primary</span>}<BikeCardMenu bikeName={bike.name} onAction={(action) => onMenuAction(bike.id, action)}/></div>
    </article>)}
    <Link className={styles.addCard} href={"/garage/add" as Route}><span className={styles.addIcon}><Icon name="add" size={24}/></span><span>Add a New Bike</span></Link>
    </section>
    {canScrollLeft && <button aria-label="Scroll bikes left" className={`${styles.scrollButton} ${styles.scrollLeft}`} onClick={() => scrollCards(-1)} type="button"><svg aria-hidden="true" width="12" height="18" viewBox="0 0 12 18" fill="none"><path d="m10 2-7 7 7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></button>}
    {canScrollRight && <button aria-label="Scroll bikes right" className={`${styles.scrollButton} ${styles.scrollRight}`} onClick={() => scrollCards(1)} type="button"><svg aria-hidden="true" width="12" height="18" viewBox="0 0 12 18" fill="none"><path d="m2 2 7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></button>}
  </div>;
}
