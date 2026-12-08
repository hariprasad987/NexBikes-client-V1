"use client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card/card";
import { DateRangePicker } from "@/components/ui/date-range-picker/date-range-picker";
import { useToast } from "@/components/ui/toast-provider/toast-provider";
import { getRides,rideUsage,type Ride } from "@/features/garage/activity-data";
import type { RideUsage } from "@/features/garage/types";
import { fontClasses } from "@/styles/fonts";
import styles from "./ride-usage-card.module.scss";
export function RideUsageCard({bikeId,usage}:{bikeId:string;usage:RideUsage}) {
 const [rides,setRides]=useState<Ride[]>([]); const [range,setRange]=useState({startDate:usage.dateStart||`${new Date().getFullYear()}-01-01`,endDate:usage.dateEnd||new Date().toISOString().slice(0,10)}); const [loading,setLoading]=useState(true); const {showToast}=useToast();
 useEffect(()=>{let cancelled=false;const timer=setTimeout(()=>{setLoading(true);setRides([]);void getRides(bikeId).then(result=>{if(!cancelled)setRides(result);}).catch(error=>{if(!cancelled)showToast({message:error.message,tone:"error"});}).finally(()=>{if(!cancelled)setLoading(false);});},0);return()=>{cancelled=true;clearTimeout(timer);};},[bikeId,showToast]);
 const data=rideUsage(rides,range.startDate,range.endDate);
 return <Card className={styles.card}><header className={styles.header}><div><h2>Ride Usage</h2><p>Yearly activity metric mapping</p></div><DateRangePicker initialStartDate={range.startDate} initialEndDate={range.endDate} onChange={setRange}/></header><dl className={styles.metrics}>{data.metrics.map(metric=><div key={metric.label}><dt>{metric.label}</dt><dd className={fontClasses.display}>{metric.value}</dd></div>)}</dl><div className={styles.chart} aria-label={data.chartTitle}>{data.chartValues.length ? data.chartValues.map((value,index)=><div className={styles.column} key={index}><div className={styles.bar} style={{height:`${Math.max(2,value/data.axisMaximum*100)}%`}} title={`${data.chartLabels[index]}: ${value.toFixed(1)} mi`}/><span>{data.chartLabels[index]}</span></div>) : <p role="status">{loading?"Loading ride activity…":"No rides recorded for this period."}</p>}</div></Card>;
}
