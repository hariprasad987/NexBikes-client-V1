import type {
  DashboardStat,
  DashboardUpdate,
  UpcomingMaintenanceItem,
} from "./types";

export const featuredBike = {
  details: [
    { label: "Total Distance", value: "2,346 mi" },
    { label: "Active Since", value: "May 12, 2022" },
    { label: "Serial Number", value: "WTU1234X5678" },
  ],
  image: "/images/bikes/trail-bike.png",
  metadata: [
    { icon: "terrain", label: "Trek", size: 22 },
    { icon: "calendar", label: "2022", size: 16 },
    { icon: "frame", label: "Large", size: 16 },
    { icon: "wheel", label: "29” Wheels", size: 16 },
    { icon: "layers", label: "Carbon", size: 16 },
  ],
  name: "Trek Fuel EX 8",
} as const;

export const dashboardStats: DashboardStat[] = [
  { icon: "gauge", label: "Mileage", unit: "mi", value: "2,346" },
  { icon: "clock", label: "Total Time", unit: "hrs", value: "14" },
  { icon: "service", label: "Next Service in", unit: "mi", value: "800" },
  { icon: "bike", label: "Total Rides", unit: "mi", value: "18" },
  { icon: "alert", label: "Active Alerts", unit: "mi", value: "02" },
];

export const upcomingMaintenance: UpcomingMaintenanceItem[] = [
  {
    due: "Due in 78 miles",
    image: "/images/dashboard/chain.png",
    name: "Chain Replacement",
    progress: 13,
    recommendation: "Recommended at 2,700 miles",
  },
  {
    due: "Due in 320miles/45 days",
    image: "/images/dashboard/bike-service.png",
    name: "Full Bike Service",
    progress: 13,
    recommendation: "Recommended every 6 months",
  },
  {
    due: "Due in 150 miles",
    image: "/images/dashboard/bottom-bracket.png",
    name: "Bottom bracket service",
    progress: 13,
    recommendation: "Recommended at1,300 miles",
  },
];

export const dashboardUpdates: DashboardUpdate[] = [
  {
    comments: 12,
    image: "/images/dashboard/chain.png",
    published: "2h ago",
    title: "You Can Now 3D Print Your Own Professional MTB Bearing Press Tools",
  },
  {
    comments: 12,
    image: "/images/auth/cyclist-ridge.png",
    published: "5h ago",
    title: "First Ride: The New Revel Ranger Gets Slacker, Stiffer, and More Trail-Focused",
  },
];

export const referenceDashboardStats: DashboardStat[] = [
  { icon: "bike", label: "Bikes in garage", value: "5", href: "/garage" },
  { icon: "tools", label: "Inspection due", value: "6", href: "/maintenance" },
  { icon: "alert", label: "Critical issues", value: "3", href: "/bike-management" },
  { icon: "activity", label: "Ride logs", value: "7", href: "/ride-logs" },
  { icon: "parts", label: "Wishlist", value: "12", href: "/wishlist" },
];

export const referenceGarageBikes = [
  { id: "rotwild-one", name: "Rotwild R.R275 X PRO", image: "/images/bikes/road-bike.png", score: 52, status: "All Good" },
  { id: "trail-one", name: "Trail Beast", image: "/images/bikes/trail-bike.png", score: 52, status: "Maintenance Due Soon" },
  { id: "rotwild-two", name: "Rotwild R.R275 X PRO", image: "/images/bikes/road-bike.png", score: 52, status: "All Good" },
  { id: "trail-two", name: "Trail Beast", image: "/images/bikes/trail-bike.png", score: 52, status: "Maintenance Due Soon" },
] as const;

export const referenceActions = [
  { name: "Rear Brake Pad", model: "Shimano Deore compatible", bike: "Rotwild R.R275 X PRO", image: "/images/bike-management/rear-brake-pad.png", imageExists: false, status: "Critical", due: "Overdue" },
  { name: "Rear Rotor", model: "Shimano SM-RT66, 180mm", bike: "Rotwild R.R275 X PRO", image: "/images/bike-management/rear-rotor.png", imageExists: false, status: "Critical", due: "Overdue" },
  { name: "Cassette", model: "Shimano Deore CS-M6100, 10–51T", bike: "Trek Fuel EX 8", image: "/images/bike-management/cassette.png", imageExists: true, status: "Critical", due: "Overdue" },
  { name: "Rear Derailleur", model: "Shimano Deore RD-M6100, Shadow RD+", bike: "Trek Fuel EX 8", image: "/images/bike-management/rear-derailleur.png", imageExists: true, status: "Warning", due: "Inspection Soon" },
  { name: "Rear Caliper", model: "Shimano Deore M6120, 4-piston", bike: "Trek Fuel EX 8", image: "/images/bike-management/rear-caliper.png", imageExists: false, status: "Warning", due: "Inspection Soon" },
  { name: "Front Rotor", model: "Shimano SM-RT66, 203mm", bike: "Trek Fuel EX 8", image: "/images/bike-management/front-rotor.png", imageExists: false, status: "Warning", due: "Inspection Soon" },
] as const;

export const referenceRides = [
  { name: "Evening Ride", bike: "Rotwild R.R275 X PRO", distance: "32.4 mi", speed: "20mph", duration: "2h 05min", date: "6 Oct 26" },
  { name: "Morning Ride", bike: "Gravel ride", distance: "18.2 mi", speed: "22mph", duration: "1h 05min", date: "1 Oct 26" },
  { name: "Evening Ride", bike: "Trail ride", distance: "27.2 mi", speed: "20mph", duration: "1h 48min", date: "23 Sep 26" },
  { name: "Sunday Ride", bike: "Rotwild R.R275 X PRO", distance: "32.4 mi", speed: "20mph", duration: "2h 05min", date: "15 Sep 26" },
] as const;

export const referenceMonthlyTrend = [
  { label: "Jan", title: "Jan 2026", distance: 39.4, elevation: 920 },
  { label: "Feb", title: "Feb 2026", distance: 47.8, elevation: 1140 },
  { label: "Mar", title: "Mar 2026", distance: 31.6, elevation: 780 },
  { label: "Apr", title: "Apr 2026", distance: 26.3, elevation: 640 },
  { label: "May", title: "May 2026", distance: 97.84, elevation: 2450 },
  { label: "Jun", title: "Jun 2026", distance: 56.2, elevation: 1320 },
  { label: "Jul", title: "Jul 2026", distance: 66.8, elevation: 1580 },
  { label: "Aug", title: "Aug 2026", distance: 44.1, elevation: 1080 },
  { label: "Sep", title: "Sep 2026", distance: 36.7, elevation: 860 },
  { label: "Oct", title: "Oct 2026", distance: 24.1, elevation: 570 },
  { label: "Nov", title: "Nov 2026", distance: 55.7, elevation: 1340 },
  { label: "Dec", title: "Dec 2026", distance: 72.3, elevation: 1750 },
] as const;

export const referenceYearlyTrend = [
  { label: "2015", title: "2015", distance: 486.2, elevation: 5840 },
  { label: "2016", title: "2016", distance: 624.5, elevation: 7320 },
  { label: "2017", title: "2017", distance: 579.8, elevation: 6910 },
  { label: "2018", title: "2018", distance: 742.1, elevation: 8460 },
  { label: "2019", title: "2019", distance: 813.6, elevation: 9250 },
  { label: "2020", title: "2020", distance: 655.3, elevation: 7680 },
  { label: "2021", title: "2021", distance: 928.4, elevation: 10840 },
  { label: "2022", title: "2022", distance: 1046.7, elevation: 12230 },
  { label: "2023", title: "2023", distance: 1168.9, elevation: 13680 },
  { label: "2024", title: "2024", distance: 1089.2, elevation: 12840 },
  { label: "2025", title: "2025", distance: 1215.6, elevation: 14310 },
  { label: "2026", title: "2026", distance: 1248.8, elevation: 14820 },
] as const;
