import type { Metadata } from "next";
import { BikeModifierView } from "@/features/garage/components/bike-modifier-view/bike-modifier-view";
export const metadata: Metadata = { title: "Bike modifier", description: "Bike modifier in your NexBikes garage.", robots: { index: false, follow: false } };
export default async function Page({searchParams}:{searchParams:Promise<{bike?:string}>}) { const {bike}=await searchParams; return <BikeModifierView initialBikeId={bike}/>; }
