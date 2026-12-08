import type { Metadata } from "next";
import { BikeManagementView } from "@/features/garage/components/bike-management-view/bike-management-view";
import { bikeManagementData } from "@/features/garage/data";
export const metadata: Metadata = { title: "Bike Management", description: "Review the parts installed on your bike.", robots: {index:false,follow:false} };
export default async function Page({searchParams}:{searchParams:Promise<{bike?:string}>}) { const {bike}=await searchParams; return <BikeManagementView data={bikeManagementData} bikeId={bike}/>; }
