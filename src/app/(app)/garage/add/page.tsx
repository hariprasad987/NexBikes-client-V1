import type { Metadata } from "next";
import { AddBikeView } from "@/features/garage/components/add-bike-view/add-bike-view";
export const metadata: Metadata = { title: "Add Bike", description: "Add Bike in your NexBikes garage.", robots: { index: false, follow: false } };
export default function Page() { return <AddBikeView />; }
