import { authenticatedFetch } from "@/lib/auth/auth-client";
import type { RideUsage } from "./types";
export type Ride = {id:string;activityName:string;myBikeId:string|null;startTimeUtc:string;distanceMeters:number;durationSeconds:number;elevationGainMeters?:number;averageSpeedMetersPerSecond?:number};
export async function getRides(bikeId?:string):Promise<Ride[]> {
 const result:Ride[]=[]; let page=1; let totalPages=1;
 do { const query=new URLSearchParams({page:String(page),limit:"100"}); if(bikeId) query.set("myBikeId",bikeId);
 const response=await authenticatedFetch(`/api/activities/?${query}`); const payload=await response.json();
 if(!response.ok||payload.status==="error")throw new Error(payload.message||"Unable to load ride activity.");
 result.push(...payload.data.activities); totalPages=payload.data.pagination.totalPages; page++; } while(page<=totalPages);
 return result;
}
export function rideUsage(rides:Ride[],start:string,end:string):RideUsage {
 const selected=rides.filter(r=>r.startTimeUtc.slice(0,10)>=start&&r.startTimeUtc.slice(0,10)<=end);
 const distance=selected.reduce((sum,r)=>sum+r.distanceMeters,0)/1609.344;
 const time=selected.reduce((sum,r)=>sum+r.durationSeconds,0);
 const elevation=selected.reduce((sum,r)=>sum+(r.elevationGainMeters??0),0);
 const dates=Array.from(new Set(selected.map(r=>r.startTimeUtc.slice(0,10)))).sort();
 const values=dates.map(date=>selected.filter(r=>r.startTimeUtc.startsWith(date)).reduce((sum,r)=>sum+r.distanceMeters,0)/1609.344);
 return {axisLabels:[],axisMaximum:Math.max(1,...values),chartLabels:dates.map(date=>new Date(date).toLocaleDateString("en-GB",{day:"2-digit",month:"short"})),chartTitle:"Ride distance in miles",chartValues:values,dateStart:start,dateEnd:end,metrics:[{label:"Rides",value:String(selected.length)},{label:"Distance",value:`${distance.toLocaleString("en-US",{maximumFractionDigits:1})} mi`},{label:"Time",value:`${Math.floor(time/3600)} h ${Math.round(time%3600/60)} m`},{label:"Elev. Gain",value:`${Math.round(elevation).toLocaleString()} m`}]};
}
