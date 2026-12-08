import type { Metadata } from "next";
import { ArchivedBikesView } from "@/features/garage/components/archived-bikes-view/archived-bikes-view";
export const metadata: Metadata = { title: "Archived bikes", description: "Archived bikes in your NexBikes garage.", robots: { index: false, follow: false } };
export default function Page() { return <ArchivedBikesView />; }
