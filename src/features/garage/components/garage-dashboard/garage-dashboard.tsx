"use client";

import { useState } from "react";

import { BikeOverview } from "@/features/garage/components/bike-overview/bike-overview";
import { BikeSelector } from "@/features/garage/components/bike-selector/bike-selector";
import { GarageHeading } from "@/features/garage/components/garage-heading/garage-heading";
import { PartsCard } from "@/features/garage/components/parts-card/parts-card";
import { RideUsageCard } from "@/features/garage/components/ride-usage-card/ride-usage-card";
import { connectedAppLinkingProfiles } from "@/features/garage/data";
import { useSavedBikes } from "@/features/garage/use-saved-bikes";
import { Button, ButtonLink } from "@/components/ui/button/button";
import { setBikeState } from "@/features/garage/api";
import { useToast } from "@/components/ui/toast-provider/toast-provider";

import styles from "./garage-dashboard.module.scss";

export function GarageDashboard() {
  const {bikes: allBikes, loading, failed, reload} = useSavedBikes();
  const [selectedBikeId, setSelectedBikeId] = useState("");
  const [query,setQuery] = useState("");
  const [saving,setSaving] = useState(false);
  const {showToast}=useToast();
  const bikes=allBikes.filter(b=>b.state === "active");
  const selectedBike=bikes.find(b=>b.id === selectedBikeId) ?? bikes[0];
  const visible=bikes.filter(b=>`${b.name} ${b.model}`.toLowerCase().includes(query.toLowerCase()));
  async function archive(state:"archived"|"sold") {
   if(!selectedBike || saving) return; setSaving(true);
   try {await setBikeState(selectedBike.id,state); await reload(); showToast({message:state === "sold" ? "Bike marked as sold." : "Bike archived.",tone:"success"});}
   catch(error){showToast({message:error instanceof Error ? error.message : "Unable to update bike.",tone:"error"});} finally {setSaving(false);}
  }

  return (
    <section className={styles.page}>
      <GarageHeading archivedCount={allBikes.length-bikes.length} query={query} onSearch={setQuery} />
      <BikeSelector bikes={visible} onSelect={setSelectedBikeId} selectedBikeId={selectedBike?.id ?? ""} />
      {loading && <p role="status">Loading your bikes…</p>}
      {failed && <Button onClick={reload} variant="secondary">Retry loading bikes</Button>}
      {!loading && !failed && !selectedBike && <p>Your garage is empty. <ButtonLink href="/garage/add" variant="text">Add your first bike</ButtonLink></p>}
      {selectedBike && <>

      <section
        aria-labelledby={`${selectedBike.id}-overview-heading`}
        className={styles.detailsGrid}
      >
        <div className={styles.overviewColumn}>
          <BikeOverview
            bike={selectedBike}
            bikes={bikes}
            linkingProfiles={connectedAppLinkingProfiles}
          />
        </div>
        <div className={styles.secondaryContent}>
          <div className={styles.statusGrid}>
            <PartsCard bikeId={selectedBike.id} categories={selectedBike.partCategories} />
          </div>
          <RideUsageCard bikeId={selectedBike.id} usage={selectedBike.rideUsage} />
        </div>
      </section>
      <div className={styles.lifecycle}><Button disabled={saving} onClick={()=>archive("archived")} variant="secondary">Archive bike</Button><Button disabled={saving} onClick={()=>archive("sold")} variant="secondary">Mark as sold</Button></div>
      </>}
    </section>
  );
}
