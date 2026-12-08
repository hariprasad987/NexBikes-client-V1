"use client";
import { useEffect, useState } from "react";
import { BikeImage } from "@/components/ui/bike-image/bike-image";
import { Button, ButtonLink } from "@/components/ui/button/button";
import { Icon } from "@/components/ui/icon/icon";
import { SelectField } from "@/components/ui/select-field/select-field";
import { useToast } from "@/components/ui/toast-provider/toast-provider";
import { getModifierCategories, getCategoryParts, type ModifierCategory } from "@/features/garage/api";
import { useSavedBikes } from "@/features/garage/use-saved-bikes";
import { fontClasses } from "@/styles/fonts";
import { GarageBreadcrumb } from "../garage-breadcrumb/garage-breadcrumb";
import { ModifierSelection } from "../modifier-selection/modifier-selection";
import styles from "./bike-modifier-view.module.scss";
export function BikeModifierView({initialBikeId = ""}:{initialBikeId?:string}) {
 const {bikes,loading}=useSavedBikes(); const {showToast}=useToast();
 const [bikeId,setBikeId]=useState(initialBikeId); const [categories,setCategories]=useState<ModifierCategory[]>([]); const [categoryId,setCategoryId]=useState(""); const [busy,setBusy]=useState(false);
 const bike=bikes.find(b=>b.id===bikeId) ?? bikes.find(b=>b.state==="active");
 useEffect(()=>{
  if(!bike) return; let cancelled=false;
  const timer=setTimeout(()=>{setBusy(true);setCategories([]);setCategoryId("");void getModifierCategories(bike.id).then(result=>{if(!cancelled)setCategories(result.categories);}).catch(error=>{if(!cancelled)showToast({message:error.message,tone:"error"});}).finally(()=>{if(!cancelled)setBusy(false);});},0);
  return ()=>{cancelled=true;clearTimeout(timer);};
 },[bike,showToast]);
 const category=categories.find(c=>c.id===categoryId);
 return <section className={styles.page}><GarageBreadcrumb current="Bike modifier"/><h1 className={fontClasses.display}>{bike?.model || "Bike modifier"}</h1><p>Record the parts you change on {bike?.name || "your bike"}, wherever you bought them.</p>{loading && <p role="status">Loading your bike…</p>}{bike ? <div className={styles.layout}><div className={styles.canvas}><div className={styles.image}><BikeImage alt={bike.name} fill src={bike.image} sizes="(max-width: 1000px) 90vw, 55vw" priority/></div><nav className={styles.categories} aria-label="Component groups">{categories.map(c=><Button key={c.id} variant={c.id===categoryId ? "primary" : "secondary"} onClick={()=>setCategoryId(c.id)} leadingIcon={<Icon name="part-category" size={28}/>}>{c.name} <span className={styles.count}>{getCategoryParts(c).length}</span></Button>)}</nav>{busy && <p role="status">Loading component groups…</p>}</div><aside className={styles.panel}><h2>What did you change?</h2><p>Pick the part on the bike, then the part you fitted.</p>{category ? <ModifierSelection key={`${bike.id}:${category.id}`} bikeId={bike.id} parts={getCategoryParts(category)}/> : <div className={styles.empty}>Choose a component group, to see compatible and non-compatible alternatives.</div>}</aside></div> : !loading && <ButtonLink href="/garage/add">Add a bike to get started</ButtonLink>}{bikes.filter(b=>b.state==="active").length>1 && <div className={styles.change}><SelectField label="Change bike" value={bike?.id ?? ""} onValueChange={setBikeId} options={bikes.filter(b=>b.state==="active").map(b=>({label:b.name,value:b.id}))}/></div>}</section>;
}
