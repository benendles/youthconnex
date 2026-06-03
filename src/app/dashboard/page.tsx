import { getSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Briefcase, MapPin, CheckCircle, Clock, XCircle, User } from "lucide-react";
import { SECTOR_LABELS, TYPE_LABELS } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type AppStatus = "PENDING" | "REVIEWED" | "ACCEPTED" | "REJECTED";
type AppItem = {
  id: string;
  status: AppStatus;
  opportunity: { id: string; title: string; city: string; region: string; sector: string; type: string; employer: { name: string } };
};
type OppItem = { id: string; title: string; city: string; region: string; sector: string; _count: { applications: number } };

const statusConfig = {
  PENDING: { label: "Pending", icon: Clock, variant: "yellow" as const },
  REVIEWED: { label: "Reviewed", icon: Clock, variant: "blue" as const },
  ACCEPTED: { label: "Accepted", icon: CheckCircle, variant: "green" as const },
  REJECTED: { label: "Rejected", icon: XCircle, variant: "red" as const },
};

export default async function DashboardPage() {
  const session = await getSession();
  if (!session) redirect("/auth/login");

  const applications = await prisma.application.findMany({
    where: { userId: session.userId },
    include: {
      opportunity: {
        select: {
          id: true, title: true, city: true, region: true,
          sector: true, type: true,
          employer: { select: { name: true } },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  const myOpportunities =
    session.role !== "YOUTH"
      ? await prisma.opportunity.findMany({
          where: { employerId: session.userId },
          include: { _count: { select: { applications: true } } },
          orderBy: { createdAt: "desc" },
        })
      : [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 space-y-10">
      {/* Profile card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-center gap-4">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
          <User className="w-7 h-7 text-green-700" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">{session.name}</h1>
          <p className="text-sm text-gray-500">{session.email} · <span className="text-green-600 font-medium">{session.role}</span></p>
        </div>
        {session.role !== "YOUTH" && (
          <Link href="/post" className="ml-auto px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition-colors">
            Post Opportunity
          </Link>
        )}
      </div>

      {/* Applications */}
      <section>
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-green-600" />
          My Applications ({applications.length})
        </h2>

        {applications.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-500">
            <Briefcase className="w-10 h-10 mx-auto mb-3 text-gray-300" />
            <p className="font-medium">No applications yet</p>
            <Link href="/opportunities" className="text-green-600 text-sm mt-2 inline-block hover:underline">
              Browse opportunities
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {(applications as AppItem[]).map((app) => {
              const s = statusConfig[app.status];
              return (
                <div key={app.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-start justify-between gap-4">
                  <div className="space-y-1">
                    <Link href={`/opportunities/${app.opportunity.id}`} className="font-semibold text-gray-900 hover:text-green-700 transition-colors">
                      {app.opportunity.title}
                    </Link>
                    <div className="flex items-center gap-1.5 text-sm text-gray-500">
                      <MapPin className="w-3.5 h-3.5" />
                      {app.opportunity.city}, {app.opportunity.region}
                    </div>
                    <div className="flex gap-2">
                      <Badge variant="default">{SECTOR_LABELS[app.opportunity.sector]}</Badge>
                      <Badge variant="default">{TYPE_LABELS[app.opportunity.type]}</Badge>
                    </div>
                  </div>
                  <Badge variant={s.variant} className="shrink-0 flex items-center gap-1">
                    <s.icon className="w-3 h-3" />
                    {s.label}
                  </Badge>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Posted opportunities (non-youth) */}
      {session.role !== "YOUTH" && (
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-green-600" />
            My Posted Opportunities ({myOpportunities.length})
          </h2>
          {myOpportunities.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-10 text-center text-gray-500">
              <p className="font-medium">No opportunities posted yet</p>
              <Link href="/post" className="text-green-600 text-sm mt-2 inline-block hover:underline">
                Post your first opportunity
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {(myOpportunities as OppItem[]).map((op) => (
                <div key={op.id} className="bg-white rounded-xl border border-gray-200 p-4 flex items-center justify-between gap-4">
                  <div>
                    <Link href={`/opportunities/${op.id}`} className="font-semibold text-gray-900 hover:text-green-700">
                      {op.title}
                    </Link>
                    <p className="text-sm text-gray-500 mt-0.5">{op.city}, {op.region} · {SECTOR_LABELS[op.sector]}</p>
                  </div>
                  <Badge variant="blue">{op._count.applications} applicant{op._count.applications !== 1 ? "s" : ""}</Badge>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
