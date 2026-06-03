import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { MapPin, Briefcase, Users, Calendar, Star } from "lucide-react";
import { SECTOR_LABELS, SECTOR_COLORS, TYPE_LABELS, CAMEROON_REGIONS } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const SECTOR_BADGE_VARIANT: Record<string, "green" | "orange" | "blue" | "purple" | "red" | "yellow" | "teal" | "default"> = {
  AGRICULTURE: "green", CONSTRUCTION: "orange", SERVICES: "blue",
  TECHNOLOGY: "purple", EDUCATION: "blue", HEALTH: "red",
  INFORMAL: "yellow", STATE_PROJECT: "teal",
};

type SearchParams = Promise<{ sector?: string; region?: string; type?: string }>;
type OpportunityItem = {
  id: string; title: string; description: string; sector: string; type: string;
  region: string; city: string; slots: number; deadline: Date | null;
  isStateFunded: boolean; employer: { name: string };
};

export default async function OpportunitiesPage({ searchParams }: { searchParams: SearchParams }) {
  const { sector, region, type } = await searchParams;

  const opportunities = await prisma.opportunity.findMany({
    where: {
      isActive: true,
      ...(sector ? { sector: sector as never } : {}),
      ...(region ? { region } : {}),
      ...(type ? { type: type as never } : {}),
    },
    include: { employer: { select: { name: true } } },
    orderBy: [{ isStateFunded: "desc" }, { createdAt: "desc" }],
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Opportunities</h1>
          <p className="text-gray-500 mt-1">{opportunities.length} opportunities found</p>
        </div>
        <Link href="/map" className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-lg text-sm font-medium hover:bg-green-100 transition-colors border border-green-200">
          <MapPin className="w-4 h-4" />
          View on Map
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6 flex flex-wrap gap-3">
        <form method="GET" className="flex flex-wrap gap-3 w-full">
          <select name="sector" defaultValue={sector || ""} className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-500">
            <option value="">All Sectors</option>
            {Object.entries(SECTOR_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <select name="region" defaultValue={region || ""} className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-500">
            <option value="">All Regions</option>
            {CAMEROON_REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
          </select>
          <select name="type" defaultValue={type || ""} className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-green-500">
            <option value="">All Types</option>
            {Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <button type="submit" className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors">
            Filter
          </button>
          {(sector || region || type) && (
            <Link href="/opportunities" className="px-4 py-2 text-red-500 text-sm hover:text-red-700 flex items-center">
              Clear filters
            </Link>
          )}
        </form>
      </div>

      {opportunities.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <Briefcase className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p className="text-lg font-medium">No opportunities found</p>
          <p className="text-sm mt-1">Try adjusting your filters or check back later.</p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {(opportunities as OpportunityItem[]).map((op) => (
            <Link
              key={op.id}
              href={`/opportunities/${op.id}`}
              className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-green-200 transition-all group p-5 flex flex-col gap-3"
            >
              {/* Sector colour strip */}
              <div className="h-1 rounded-full -mt-5 -mx-5 mb-0" style={{ background: SECTOR_COLORS[op.sector] || "#6b7280" }} />

              <div className="flex items-start justify-between gap-2 mt-2">
                <h3 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors line-clamp-2 leading-snug">
                  {op.title}
                </h3>
                {op.isStateFunded && <Star className="w-4 h-4 text-yellow-500 shrink-0 fill-yellow-400" />}
              </div>

              <div className="flex items-center gap-1.5 text-sm text-gray-500">
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                {op.city}, {op.region}
              </div>

              <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">{op.description}</p>

              <div className="flex gap-2 flex-wrap mt-auto">
                <Badge variant={SECTOR_BADGE_VARIANT[op.sector] || "default"}>
                  {SECTOR_LABELS[op.sector]}
                </Badge>
                <Badge variant="default">{TYPE_LABELS[op.type]}</Badge>
                {op.isStateFunded && <Badge variant="yellow">State Funded</Badge>}
              </div>

              <div className="border-t border-gray-100 pt-3 flex items-center justify-between text-xs text-gray-400">
                <div className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {op.slots} slot{op.slots !== 1 ? "s" : ""}
                </div>
                {op.deadline && (
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(op.deadline).toLocaleDateString()}
                  </div>
                )}
                <div className="flex items-center gap-1">
                  <Briefcase className="w-3 h-3" />
                  {op.employer.name}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
