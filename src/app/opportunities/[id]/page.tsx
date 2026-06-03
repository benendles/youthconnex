import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MapPin, Briefcase, Phone, Mail, Calendar, Users, Star, ArrowLeft, Building2 } from "lucide-react";
import { SECTOR_LABELS, SECTOR_COLORS, TYPE_LABELS } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import ApplyButton from "./ApplyButton";

type Params = Promise<{ id: string }>;

export default async function OpportunityDetailPage({ params }: { params: Params }) {
  const { id } = await params;
  const session = await getSession();

  const opportunity = await prisma.opportunity.findUnique({
    where: { id },
    include: {
      employer: { select: { name: true, email: true, phone: true } },
      _count: { select: { applications: true } },
    },
  });

  if (!opportunity) notFound();

  const hasApplied = session
    ? !!(await prisma.application.findUnique({
        where: { userId_opportunityId: { userId: session.userId, opportunityId: id } },
      }))
    : false;

  const color = SECTOR_COLORS[opportunity.sector] || "#6b7280";

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <Link href="/opportunities" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-green-700 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Opportunities
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Header bar */}
        <div className="h-2" style={{ background: color }} />

        <div className="p-6 space-y-6">
          {/* Title */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant={opportunity.isStateFunded ? "yellow" : "default"}>
                  {opportunity.isStateFunded ? "State Funded" : TYPE_LABELS[opportunity.type]}
                </Badge>
                <Badge variant="default" style={{ backgroundColor: `${color}20`, color }}>
                  {SECTOR_LABELS[opportunity.sector]}
                </Badge>
              </div>
              <h1 className="text-2xl font-bold text-gray-900">{opportunity.title}</h1>
            </div>
            {opportunity.isStateFunded && <Star className="w-6 h-6 text-yellow-500 fill-yellow-400 shrink-0" />}
          </div>

          {/* Meta grid */}
          <div className="grid sm:grid-cols-2 gap-4 bg-gray-50 rounded-lg p-4">
            <div className="flex items-center gap-3 text-sm">
              <MapPin className="w-4 h-4 text-gray-400" />
              <div>
                <div className="text-xs text-gray-400">Location</div>
                <div className="font-medium text-gray-800">{opportunity.city}, {opportunity.region}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Building2 className="w-4 h-4 text-gray-400" />
              <div>
                <div className="text-xs text-gray-400">Posted by</div>
                <div className="font-medium text-gray-800">{opportunity.employer.name}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Users className="w-4 h-4 text-gray-400" />
              <div>
                <div className="text-xs text-gray-400">Available Slots</div>
                <div className="font-medium text-gray-800">{opportunity.slots} position{opportunity.slots !== 1 ? "s" : ""}</div>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Briefcase className="w-4 h-4 text-gray-400" />
              <div>
                <div className="text-xs text-gray-400">Applications</div>
                <div className="font-medium text-gray-800">{opportunity._count.applications} submitted</div>
              </div>
            </div>
            {opportunity.deadline && (
              <div className="flex items-center gap-3 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <div>
                  <div className="text-xs text-gray-400">Deadline</div>
                  <div className="font-medium text-gray-800">{new Date(opportunity.deadline).toLocaleDateString("en-CM", { dateStyle: "long" })}</div>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h2 className="font-semibold text-gray-900 mb-2">About this Opportunity</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">{opportunity.description}</p>
          </div>

          {/* Contact */}
          {(opportunity.contactEmail || opportunity.contactPhone) && (
            <div>
              <h2 className="font-semibold text-gray-900 mb-2">Contact Information</h2>
              <div className="space-y-2">
                {opportunity.contactEmail && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <a href={`mailto:${opportunity.contactEmail}`} className="text-green-600 hover:underline">{opportunity.contactEmail}</a>
                  </div>
                )}
                {opportunity.contactPhone && (
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <a href={`tel:${opportunity.contactPhone}`} className="text-green-600 hover:underline">{opportunity.contactPhone}</a>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Apply section */}
          <div className="border-t border-gray-100 pt-5">
            {session ? (
              <ApplyButton opportunityId={id} hasApplied={hasApplied} />
            ) : (
              <div className="text-center space-y-3">
                <p className="text-gray-500 text-sm">You need an account to apply for this opportunity.</p>
                <div className="flex gap-3 justify-center">
                  <Link href="/auth/login" className="px-5 py-2.5 border border-green-600 text-green-700 rounded-lg text-sm font-medium hover:bg-green-50 transition-colors">
                    Sign In
                  </Link>
                  <Link href="/auth/register" className="px-5 py-2.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-green-700 transition-colors">
                    Create Account
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
