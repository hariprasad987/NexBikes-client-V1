"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { BikeSearchStep } from "@/features/auth/components/bike-search-step/bike-search-step";
import { BikeDetailsStep } from "@/features/auth/components/bike-details-step/bike-details-step";
import { addBikeToGarage } from "@/features/auth/data";
import type { BikeOption, AddBikePayload } from "@/features/auth/types";
import { useToast } from "@/components/ui/toast-provider/toast-provider";
import { GarageBreadcrumb } from "../garage-breadcrumb/garage-breadcrumb";
import styles from "./add-bike-view.module.scss";
export function AddBikeView() {
 const router = useRouter(); const { showToast } = useToast();
 const [bike,setBike] = useState<BikeOption | null>(null);
 const [details,setDetails] = useState(false); const [saving,setSaving] = useState(false);
 async function save(payload: AddBikePayload) {
  if(saving) return; setSaving(true);
  try { const result = await addBikeToGarage(payload); showToast({message:result.message,tone:"success"}); router.push("/garage"); }
  catch(error) { showToast({message:error instanceof Error ? error.message : "Unable to add bike.",tone:"error"}); }
  finally { setSaving(false); }
 }
 return <section className={styles.page}><GarageBreadcrumb current="Add Bike" />{details && bike ? <BikeDetailsStep bike={bike} isSubmitting={saving} onAddBike={save} onPrevious={()=>setDetails(false)} onSkip={()=>router.push("/garage")} /> : <BikeSearchStep variant="garage" selectedBikeId={bike?.id ?? ""} onSelectBike={setBike} onSkip={()=>router.push("/garage")} onContinue={()=>{if(bike) setDetails(true); else showToast({message:"Select a bike to continue.",tone:"error"});}} />}</section>;
}
