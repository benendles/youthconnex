"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { SECTOR_BG_CLASS, SECTOR_COLORS, SECTOR_LABELS, TYPE_LABELS } from "@/lib/utils";
import { MapPin, X, Briefcase, Phone, Mail, Calendar, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";

type Opportunity = {
  id: string;
  title: string;
  description: string;
  sector: string;
  type: string;
  region: string;
  city: string;
  latitude: number;
  longitude: number;
  slots: number;
  deadline: string | null;
  contactEmail: string | null;
  contactPhone: string | null;
  isStateFunded: boolean;
  employer: { name: string };
};

const SECTOR_BADGE_VARIANT: Record<string, "green" | "orange" | "blue" | "purple" | "red" | "yellow" | "teal" | "default"> = {
  AGRICULTURE: "green", CONSTRUCTION: "orange", SERVICES: "blue",
  TECHNOLOGY: "purple", EDUCATION: "blue", HEALTH: "red",
  INFORMAL: "yellow", STATE_PROJECT: "teal",
};

const LAYER_ID = "opportunities";
const SOURCE_ID = "opportunities";
const HALO_LAYER_ID = "opportunities-halo";

// Build Mapbox match expression for sector colours
const colorExpression: mapboxgl.Expression = [
  "match", ["get", "sector"],
  ...Object.entries(SECTOR_COLORS).flatMap(([k, v]) => [k, v]),
  "#6b7280",
];

function toGeoJSON(opportunities: Opportunity[]): GeoJSON.FeatureCollection {
  return {
    type: "FeatureCollection",
    features: opportunities.map((op) => ({
      type: "Feature",
      id: op.id,
      geometry: { type: "Point", coordinates: [op.longitude, op.latitude] },
      properties: { id: op.id, sector: op.sector, isStateFunded: op.isStateFunded },
    })),
  };
}

interface MapViewProps {
  opportunities: Opportunity[];
  filter: { sector: string; region: string; type: string };
}

export default function MapView({ opportunities, filter }: MapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const lookupRef = useRef<Map<string, Opportunity>>(new Map());
  const [selected, setSelected] = useState<Opportunity | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  const getFiltered = useCallback(() =>
    opportunities.filter((op) => {
      if (filter.sector && op.sector !== filter.sector) return false;
      if (filter.region && op.region !== filter.region) return false;
      if (filter.type && op.type !== filter.type) return false;
      return true;
    }), [opportunities, filter]);

  // Initialise map and layers once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [12.35, 5.5],
      zoom: 6.8,
    });

    map.addControl(new mapboxgl.NavigationControl(), "top-right");
    map.addControl(new mapboxgl.ScaleControl({ unit: "metric" }), "bottom-left");

    // Set ref immediately so other effects can read it
    mapRef.current = map;

    map.on("load", () => {
      map.addSource(SOURCE_ID, { type: "geojson", data: toGeoJSON([]) });

      // Gold halo for state-funded pins
      map.addLayer({
        id: HALO_LAYER_ID,
        type: "circle",
        source: SOURCE_ID,
        filter: ["==", ["get", "isStateFunded"], true],
        paint: {
          "circle-radius": 14,
          "circle-color": "#f59e0b",
          "circle-opacity": 0.35,
          "circle-stroke-width": 2,
          "circle-stroke-color": "#f59e0b",
          "circle-stroke-opacity": 0.7,
        },
      });

      // Main dots
      map.addLayer({
        id: LAYER_ID,
        type: "circle",
        source: SOURCE_ID,
        paint: {
          "circle-radius": 9,
          "circle-color": colorExpression,
          "circle-stroke-width": 2.5,
          "circle-stroke-color": "#ffffff",
          "circle-opacity": 0.95,
        },
      });

      map.on("mouseenter", LAYER_ID, () => { map.getCanvas().style.cursor = "pointer"; });
      map.on("mouseleave", LAYER_ID, () => { map.getCanvas().style.cursor = ""; });

      map.on("click", LAYER_ID, (e) => {
        const id = e.features?.[0]?.properties?.id as string;
        if (id) setSelected(lookupRef.current.get(id) ?? null);
      });

      map.on("click", (e) => {
        const hits = map.queryRenderedFeatures(e.point, { layers: [LAYER_ID] });
        if (!hits.length) setSelected(null);
      });

      // Signal that layers exist and data can be pushed
      setMapLoaded(true);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Push data into the source whenever map is ready OR filter/data changes
  useEffect(() => {
    if (!mapLoaded) return;
    const map = mapRef.current;
    if (!map) return;

    const filtered = getFiltered();
    lookupRef.current = new Map(filtered.map((op) => [op.id, op]));

    const source = map.getSource(SOURCE_ID) as mapboxgl.GeoJSONSource | undefined;
    source?.setData(toGeoJSON(filtered) as never);
  }, [mapLoaded, getFiltered]);

  return (
    <div className="relative w-full h-full">
      <div ref={containerRef} className="w-full h-full" />

      {/* Legend */}
      <div className="absolute bottom-8 right-4 z-10 bg-white rounded-lg shadow-lg p-3 text-xs space-y-1.5 max-w-[160px]">
        <div className="font-semibold text-gray-700 mb-2">Sectors</div>
        {Object.keys(SECTOR_LABELS).map((key) => (
          <div key={key} className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full shrink-0 ${SECTOR_BG_CLASS[key] || "bg-gray-500"}`} />
            <span className="text-gray-600 truncate">{SECTOR_LABELS[key]}</span>
          </div>
        ))}
        <div className="border-t pt-1.5 flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-400 shrink-0 ring-2 ring-yellow-300" />
          <span className="text-gray-600">State Funded</span>
        </div>
      </div>

      {/* Detail panel */}
      {selected && (
        <div className="absolute top-4 left-4 z-10 w-80 bg-white rounded-xl shadow-xl border border-gray-200 overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full shrink-0 ${SECTOR_BG_CLASS[selected.sector] || "bg-gray-500"}`} />
              <span className="text-xs font-medium text-gray-500">{SECTOR_LABELS[selected.sector]}</span>
            </div>
            <button type="button" title="Close" onClick={() => setSelected(null)} className="text-gray-400 hover:text-gray-600">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3">
            <div>
              <h3 className="font-bold text-gray-900 text-base leading-snug">{selected.title}</h3>
              <div className="flex items-center gap-1.5 mt-1 text-sm text-gray-500">
                <MapPin className="w-3.5 h-3.5" />
                {selected.city}, {selected.region}
              </div>
            </div>

            <div className="flex gap-2 flex-wrap">
              <Badge variant={SECTOR_BADGE_VARIANT[selected.sector] || "default"}>
                {SECTOR_LABELS[selected.sector]}
              </Badge>
              <Badge variant="default">{TYPE_LABELS[selected.type]}</Badge>
              {selected.isStateFunded && <Badge variant="yellow">State Funded</Badge>}
            </div>

            <p className="text-sm text-gray-600 leading-relaxed line-clamp-3">{selected.description}</p>

            <div className="space-y-1.5 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Briefcase className="w-3.5 h-3.5 text-gray-400" />
                <span>{selected.employer.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5 text-gray-400" />
                <span>{selected.slots} slot{selected.slots !== 1 ? "s" : ""} available</span>
              </div>
              {selected.deadline && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" />
                  <span>Deadline: {new Date(selected.deadline).toLocaleDateString()}</span>
                </div>
              )}
              {selected.contactEmail && (
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-gray-400" />
                  <span className="truncate">{selected.contactEmail}</span>
                </div>
              )}
              {selected.contactPhone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-gray-400" />
                  <span>{selected.contactPhone}</span>
                </div>
              )}
            </div>

            <Link
              href={`/opportunities/${selected.id}`}
              className="block w-full text-center bg-green-600 text-white text-sm font-medium py-2.5 rounded-lg hover:bg-green-700 transition-colors"
            >
              View & Apply
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
