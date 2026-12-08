"use client";
import { useEffect, useState } from "react";
import { BikeManagementSummary } from "../bike-management-summary/bike-management-summary";
import { BikePartsCatalog } from "../bike-parts-catalog/bike-parts-catalog";
import { GarageBreadcrumb } from "../garage-breadcrumb/garage-breadcrumb";
import { SelectField } from "@/components/ui/select-field/select-field";
import { useToast } from "@/components/ui/toast-provider/toast-provider";
import { getModifierCategories, toManagedParts, type ModifierCategory } from "@/features/garage/api";
import { useSavedBikes } from "@/features/garage/use-saved-bikes";
import type { BikeManagementData } from "@/features/garage/types";
import styles from "./bike-management-view.module.scss";
export function BikeManagementView({data,bikeId}:{data:BikeManagementData;bikeId?:string}) {
 const {bikes,loading}=useSavedBikes(); const [selected,setSelected]=useState(bikeId ?? ""); const [categories,setCategories]=useState<ModifierCategory[]>([]); const [busy,setBusy]=useState(false); const {showToast}=useToast();
 const bike=bikes.find(b=>b.id===selected) ?? bikes.find(b=>b.state==="active");
 useEffect(()=>{if(!bike)return;let cancelled=false;const timer=setTimeout(()=>{setCategories([]);setBusy(true);void getModifierCategories(bike.id).then(result=>{if(!cancelled)setCategories(result.categories);}).catch(error=>{if(!cancelled)showToast({message:error.message,tone:"error"});}).finally(()=>{if(!cancelled)setBusy(false);});},0);return()=>{cancelled=true;clearTimeout(timer);};},[bike,showToast]);
 const managed=bike ? {id:bike.id,name:bike.name,model:bike.model,image:bike.image,frame:bike.details.find(d=>d.label==="Frame Type")?.value ?? "—",year:bike.editDetails.year,groupset:bike.editDetails.purchaseDate||"—",health:bike.health.score,healthStatus:"Unknown",syncedApps:"Not connected",lastSynced:"—",totalDistance:"—"} : null;
 return <section className={styles.page}><GarageBreadcrumb current="Bike Management"/>{managed && <><BikeManagementSummary bike={managed}/>{bikes.length>1 && <SelectField label="Change bike" value={bike?.id} onValueChange={setSelected} options={bikes.filter(b=>b.state==="active").map(b=>({label:b.name,value:b.id}))}/>}<BikePartsCatalog categories={data.categories} parts={toManagedParts(categories)}/></>}{(loading||busy)&&<p role="status">Loading bike parts…</p>}{!loading&&!bike&&<p>Add a bike in My Garage to manage its parts.</p>}</section>;
}
