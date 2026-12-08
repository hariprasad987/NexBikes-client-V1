"use client";

import { useState } from "react";
import { useToast } from "@/components/ui/toast-provider/toast-provider";
import type { BikeCardAction } from "@/features/garage/components/bike-card-menu/bike-card-menu";

import { BikeOverview } from "@/features/garage/components/bike-overview/bike-overview";
import { BikeSelector } from "@/features/garage/components/bike-selector/bike-selector";
import { GarageHeading } from "@/features/garage/components/garage-heading/garage-heading";
import { PartsCard } from "@/features/garage/components/parts-card/parts-card";
import { RideUsageCard } from "@/features/garage/components/ride-usage-card/ride-usage-card";
import { connectedAppLinkingProfiles, garageArchivedCount, garagePageBikes } from "@/features/garage/data";

import styles from "./garage-dashboard.module.scss";

export function GarageDashboard() {
  const [selectedBikeId, setSelectedBikeId] = useState(garagePageBikes[0]?.id ?? "");
  const [query, setQuery] = useState("");
  const [primaryBikeId, setPrimaryBikeId] = useState(garagePageBikes.find((bike) => bike.primary)?.id ?? "");
  const [hiddenBikeIds, setHiddenBikeIds] = useState<string[]>([]);
  const [additionalArchivedCount, setAdditionalArchivedCount] = useState(0);
  const { showToast } = useToast();
  const pageBikes = garagePageBikes.filter((bike) => !hiddenBikeIds.includes(bike.id)).map((bike) => ({ ...bike, primary: bike.id === primaryBikeId }));
  const visible = pageBikes.filter((bike) => `${bike.name} ${bike.model}`.toLowerCase().includes(query.trim().toLowerCase()));
  const selectedBike = visible.find((bike) => bike.id === selectedBikeId) ?? visible[0];

  function handleMenuAction(id: string, action: BikeCardAction) {
    const bike = pageBikes.find((candidate) => candidate.id === id);
    if (!bike) return;
    if (action === "default") {
      setPrimaryBikeId(id);
      showToast({ message: `${bike.name} is now your default bike.`, tone: "success" });
      return;
    }
    setHiddenBikeIds((current) => [...current, id]);
    if (action === "archive" || action === "sold") setAdditionalArchivedCount((current) => current + 1);
    showToast({ message: action === "archive" ? `${bike.name} archived.` : action === "sold" ? `${bike.name} marked as sold.` : `${bike.name} removed.`, tone: "success" });
  }

  return (
    <section className={styles.page} data-garage>
      <GarageHeading archivedCount={garageArchivedCount + additionalArchivedCount} query={query} onSearch={setQuery} />
      <BikeSelector bikes={visible} onMenuAction={handleMenuAction} onSelect={setSelectedBikeId} selectedBikeId={selectedBike?.id ?? ""} />
      {visible.length === 0 && <p className={styles.empty}>No bikes match your search.</p>}
      {selectedBike && <>

      <section
        aria-labelledby={`${selectedBike.id}-overview-heading`}
        className={styles.detailsGrid}
      >
        <div className={styles.overviewColumn}>
          <BikeOverview
            bike={selectedBike}
            bikes={pageBikes}
            linkingProfiles={connectedAppLinkingProfiles}
          />
        </div>
        <div className={styles.secondaryContent}>
          <PartsCard bikeId={selectedBike.id} categories={selectedBike.partCategories} />
          <RideUsageCard usage={selectedBike.rideUsage} />
        </div>
      </section>
      </>}
    </section>
  );
}
