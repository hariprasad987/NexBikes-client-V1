import { authenticatedFetch } from "@/lib/auth/auth-client";
import { getPhotoUrl } from "@/features/auth/data";
import { bikeManagementData } from "./data";
import type { Bike, ManagedBikePart, BikeManagementCategoryId } from "./types";
export type SavedBike = Bike & { state: "active" | "archived" | "sold"; archivedAt: string; soldPrice: number | null; notes: string };
export type ModifierPart = { id: string; name: string; defaultPart?: string | null; savedSelection?: { selectedSKUName: string | null } | null };
export type ModifierCategory = { id: string; name: string; parts?: ModifierPart[]; subCategories?: { id: string; name: string; parts: ModifierPart[] }[] };
export async function garageRequest<T>(path: string, init?: RequestInit): Promise<T> {
 const response = await authenticatedFetch(`/api/my-bikes${path}`,init);
 const payload = await response.json();
 if(!response.ok || payload.status === "error") throw new Error(payload.message || "Unable to load your garage.");
 return payload.data as T;
}
function record(value:unknown): Record<string,unknown> { return value && typeof value === "object" ? value as Record<string,unknown> : {}; }
function text(value:unknown): string { return Array.isArray(value) ? value.map(text).join(", ") : typeof value === "string" || typeof value === "number" ? String(value) : ""; }
export async function getSavedBikes(): Promise<SavedBike[]> {
 const rows = await garageRequest<unknown[]>("/");
 return rows.map(value=>{
  const row=record(value), detail=record(row.bikeDetails);
  const name=text(row.nickName)||text(detail.nameOfBike)||text(detail.model)||"My bike";
  const brand=text(detail.manufacturerName), model=text(detail.model)||text(detail.nameOfBike);
  const image = Object.entries(detail).filter(([key])=>key.startsWith("s3Url_")).map(([,value])=>getPhotoUrl(value)).find(Boolean) || getPhotoUrl(detail.photo) || "/images/bikes/bike-image-not-available.png";
  const editDetails={brand,model,series:text(detail.nameOfBike),year:text(row.selectedYear),frameSize:text(detail.size),purchaseDate:text(row.purchaseDate).slice(0,10),serialNumber:text(row.serialNumber)};
  return {id:text(row.myBikeId),name,model,image,state:row.state === "sold" ? "sold" : row.state === "archived" ? "archived" : "active",archivedAt:text(row.archivedAt),soldPrice:typeof row.soldPrice === "number" ? row.soldPrice : null,notes:text(row.notes),editDetails,
   details:[{label:"Brand",value:brand},{label:"Series",value:editDetails.series},{label:"Model",value:model},{label:"Model Year",value:editDetails.year},{label:"Frame Size",value:editDetails.frameSize},{label:"Date of Purchase",value:editDetails.purchaseDate},{label:"Serial Number",value:editDetails.serialNumber}].map(item=>({...item,value:item.value||"—"})),
   health:{score:-1,status:"Unknown",description:[]},connectedApps:[],maintenanceItems:[],partCategories:bikeManagementData.categories.filter(c=>c.id!=="all").map(c=>({name:c.label})),
   rideUsage:{axisLabels:[],axisMaximum:100,chartLabels:[],chartTitle:"Ride usage",chartValues:[],dateStart:"",dateEnd:"",metrics:[]}
  };
 });
}
export function setBikeState(id:string,state:SavedBike["state"]) { return garageRequest(`/${encodeURIComponent(id)}/state`,{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({state})}); }
export function getModifierCategories(id:string) { return garageRequest<{categories:ModifierCategory[]}>(`/modifiers?myBikeId=${encodeURIComponent(id)}`); }
export function getCategoryParts(category:ModifierCategory) { return [...(category.parts ?? []),...(category.subCategories ?? []).flatMap(sub=>sub.parts ?? [])]; }

export function toManagedParts(categories:ModifierCategory[]):ManagedBikePart[] {
 return categories.flatMap(category=>{
  const label=category.name.toLowerCase();
  const categoryId:Exclude<BikeManagementCategoryId,"all">=label.includes("brak")?"brake-rotors":label.includes("wheel")?"wheels":label.includes("cockpit")?"cockpit":label.includes("drive")?"drivetrain":label.includes("system")?"e-system":"fork-frame-fit";
  return getCategoryParts(category).map(part=>{
   const visual=bikeManagementData.parts.find(p=>p.details.displayName.toLowerCase()===part.name.toLowerCase())?.visual ?? {kind:"icon" as const,name:"parts" as const};
   return {id:part.id,name:part.name,model:part.savedSelection?.selectedSKUName||part.defaultPart||"Not recorded",category:categoryId,categoryLabel:category.name,health:-1,status:"Need Attention" as const,visual,details:{displayName:part.name,description:"No inspection record available.",installedOn:"Not recorded",installationStatus:"Installed",lastMaintenance:"Not recorded",metadata:[],specifications:[],usage:{current:0,expected:0,remaining:0,usedPercent:0,endOfLife:"Unknown",unit:"mi"}}};
  });
 });
}
