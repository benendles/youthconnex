import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const CAMEROON_REGIONS = [
  "Adamawa", "Centre", "East", "Far North",
  "Littoral", "North", "Northwest", "South", "Southwest", "West",
];

export const SECTOR_LABELS: Record<string, string> = {
  AGRICULTURE: "Agriculture",
  CONSTRUCTION: "Construction",
  SERVICES: "Services",
  TECHNOLOGY: "Technology",
  EDUCATION: "Education",
  HEALTH: "Health",
  INFORMAL: "Informal Sector",
  STATE_PROJECT: "State Project",
};

export const SECTOR_BG_CLASS: Record<string, string> = {
  AGRICULTURE: "bg-green-600",
  CONSTRUCTION: "bg-orange-600",
  SERVICES: "bg-blue-600",
  TECHNOLOGY: "bg-purple-600",
  EDUCATION: "bg-cyan-600",
  HEALTH: "bg-red-600",
  INFORMAL: "bg-yellow-500",
  STATE_PROJECT: "bg-teal-600",
};

export const SECTOR_COLORS: Record<string, string> = {
  AGRICULTURE: "#16a34a",
  CONSTRUCTION: "#ea580c",
  SERVICES: "#2563eb",
  TECHNOLOGY: "#7c3aed",
  EDUCATION: "#0891b2",
  HEALTH: "#dc2626",
  INFORMAL: "#ca8a04",
  STATE_PROJECT: "#0f766e",
};

export const TYPE_LABELS: Record<string, string> = {
  JOB: "Job",
  INTERNSHIP: "Internship",
  COOPERATIVE: "Cooperative",
  STATE_PROJECT: "State Project",
  PARTNERSHIP: "Partnership",
};

export const CAMEROON_CITIES = [
  { city: "Yaoundé", region: "Centre", lat: 3.848, lng: 11.502 },
  { city: "Douala", region: "Littoral", lat: 4.051, lng: 9.768 },
  { city: "Bamenda", region: "Northwest", lat: 5.960, lng: 10.146 },
  { city: "Bafoussam", region: "West", lat: 5.476, lng: 10.418 },
  { city: "Garoua", region: "North", lat: 9.302, lng: 13.394 },
  { city: "Maroua", region: "Far North", lat: 10.591, lng: 14.317 },
  { city: "Ngaoundéré", region: "Adamawa", lat: 7.317, lng: 13.583 },
  { city: "Bertoua", region: "East", lat: 4.575, lng: 13.687 },
  { city: "Buea", region: "Southwest", lat: 4.153, lng: 9.241 },
  { city: "Ebolowa", region: "South", lat: 2.900, lng: 11.150 },
];
