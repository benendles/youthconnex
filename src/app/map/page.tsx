"use client";

import { useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import { CAMEROON_REGIONS, SECTOR_LABELS, TYPE_LABELS } from "@/lib/utils";
import { Filter, MapPin, Loader2 } from "lucide-react";

const MapView = dynamic(() => import("@/components/MapView"), { ssr: false });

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

export default function MapPage() {
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ sector: "", region: "", type: "" });
  const [showFilters, setShowFilters] = useState(false);

  const fetchOpportunities = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (filter.sector) params.set("sector", filter.sector);
      if (filter.region) params.set("region", filter.region);
      if (filter.type) params.set("type", filter.type);
      const res = await fetch(`/api/opportunities?${params}`);
      const data = await res.json();
      setOpportunities(data.opportunities || []);
    } catch {
      setOpportunities([]);
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchOpportunities();
  }, [fetchOpportunities]);

  const activeFilters = [filter.sector, filter.region, filter.type].filter(Boolean).length;

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-green-700 font-semibold">
          <MapPin className="w-5 h-5" />
          <span>YouthConnex Map</span>
        </div>
        <div className="h-5 w-px bg-gray-200" />
        <span className="text-sm text-gray-500">
          {loading ? "Loading..." : `${opportunities.length} opportunities shown`}
        </span>

        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-gray-700"
          >
            <Filter className="w-4 h-4" />
            Filters
            {activeFilters > 0 && (
              <span className="bg-green-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {activeFilters}
              </span>
            )}
          </button>

          {activeFilters > 0 && (
            <button
              onClick={() => setFilter({ sector: "", region: "", type: "" })}
              className="text-sm text-red-500 hover:text-red-700 px-2 py-1.5"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Filter bar */}
      {showFilters && (
        <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex flex-wrap gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">Sector</label>
            <select
              value={filter.sector}
              onChange={(e) => setFilter((f) => ({ ...f, sector: e.target.value }))}
              className="text-sm border border-gray-200 rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">All Sectors</option>
              {Object.entries(SECTOR_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">Region</label>
            <select
              value={filter.region}
              onChange={(e) => setFilter((f) => ({ ...f, region: e.target.value }))}
              className="text-sm border border-gray-200 rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">All Regions</option>
              {CAMEROON_REGIONS.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-500">Type</label>
            <select
              value={filter.type}
              onChange={(e) => setFilter((f) => ({ ...f, type: e.target.value }))}
              className="text-sm border border-gray-200 rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">All Types</option>
              {Object.entries(TYPE_LABELS).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Map */}
      <div className="flex-1 relative">
        {loading && (
          <div className="absolute inset-0 bg-white/70 z-10 flex items-center justify-center">
            <Loader2 className="w-8 h-8 text-green-600 animate-spin" />
          </div>
        )}
        <MapView opportunities={opportunities} filter={filter} />
      </div>
    </div>
  );
}
