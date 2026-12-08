"use client";
import { useCallback, useEffect, useState } from "react";
import { useToast } from "@/components/ui/toast-provider/toast-provider";
import { getSavedBikes, type SavedBike } from "./api";
export function useSavedBikes() {
 const [bikes,setBikes]=useState<SavedBike[]>([]); const [loading,setLoading]=useState(true); const [failed,setFailed]=useState(false); const {showToast}=useToast();
 const reload=useCallback(async()=>{setLoading(true);setFailed(false);try{setBikes(await getSavedBikes());}catch(error){setFailed(true);showToast({message:error instanceof Error ? error.message : "Unable to load bikes.",tone:"error"});}finally{setLoading(false);}},[showToast]);
 useEffect(()=>{const timer=setTimeout(()=>void reload(),0);return()=>clearTimeout(timer);},[reload]);
 return {bikes,loading,failed,reload};
}
