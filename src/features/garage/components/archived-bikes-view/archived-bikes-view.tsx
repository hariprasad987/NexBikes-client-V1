"use client";
import { useState } from "react";
import { BikeImage } from "@/components/ui/bike-image/bike-image";
import { Button } from "@/components/ui/button/button";
import { StatusPill } from "@/components/ui/status-pill/status-pill";
import { useToast } from "@/components/ui/toast-provider/toast-provider";
import { useSavedBikes } from "@/features/garage/use-saved-bikes";
import { setBikeState } from "@/features/garage/api";
import { fontClasses } from "@/styles/fonts";
import { GarageBreadcrumb } from "../garage-breadcrumb/garage-breadcrumb";
import styles from "./archived-bikes-view.module.scss";
export function ArchivedBikesView() {
 const {bikes,loading,failed,reload}=useSavedBikes(); const {showToast}=useToast();
 const [filter,setFilter]=useState("all"); const [saving,setSaving]=useState("");
 const archived=bikes.filter(b=>b.state!=="active");
 async function restore(id:string) {setSaving(id);try{await setBikeState(id,"active");await reload();showToast({message:"Bike restored to your garage.",tone:"success"});}catch(error){showToast({message:error instanceof Error ? error.message : "Unable to restore bike.",tone:"error"});}finally{setSaving("");}}
 return <section className={styles.page}><GarageBreadcrumb current="Archived bikes"/><h1 className={fontClasses.display}>Archived bikes</h1><p>Sold and archived bikes are listed here, not in your garage.</p><nav className={styles.tabs} aria-label="Archived bike filters">{["all","sold","archived"].map(value=><button type="button" aria-pressed={filter===value} onClick={()=>setFilter(value)} key={value}>{value} ({archived.filter(b=>value==="all"||b.state===value).length})</button>)}</nav><div className={styles.list}>{archived.filter(b=>filter==="all"||b.state===filter).map(bike=><article key={bike.id} className={styles.bike}><div className={styles.image}><BikeImage alt={bike.name} fill src={bike.image} sizes="250px"/></div><div className={styles.info}><header><h2 className={fontClasses.display}>{bike.name}</h2><StatusPill tone="solid">{bike.state === "sold" ? "Sold" : "Archived"}</StatusPill></header><p>{bike.model}</p><dl><div><dt>{bike.state === "sold" ? "Sold on" : "Archived on"}</dt><dd>{bike.archivedAt ? new Date(bike.archivedAt).toLocaleDateString("en-GB") : "—"}</dd></div>{bike.soldPrice!==null && <div><dt>Price</dt><dd>{bike.soldPrice.toLocaleString()}</dd></div>}<div><dt>Notes</dt><dd>{bike.notes || "Ride and service records kept."}</dd></div></dl></div><Button disabled={Boolean(saving)} onClick={()=>restore(bike.id)} variant="secondary">{saving===bike.id ? "Restoring…" : "Restore to garage"}</Button></article>)}</div>{loading && <p role="status">Loading archived bikes…</p>}{failed && <Button onClick={reload} variant="secondary">Retry</Button>}{!loading && !failed && !archived.some(b=>filter==="all"||b.state===filter) && <p>No {filter === "all" ? "archived or sold" : filter} bikes.</p>}</section>;
}
