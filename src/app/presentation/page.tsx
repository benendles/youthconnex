import Link from "next/link";
import { Download, Presentation } from "lucide-react";

export default function PresentationPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-6">
      <div className="inline-flex items-center gap-2 text-green-700 font-semibold text-sm bg-green-50 px-4 py-1.5 rounded-full">
        <Presentation className="w-4 h-4" />
        PowerPoint Presentation
      </div>
      <h1 className="text-3xl font-bold text-gray-900">YouthConnex — Project Slides</h1>
      <p className="text-gray-500">
        Download the auto-generated PowerPoint presentation covering the system overview,
        problem statement, solution design, UML diagrams, and implementation plan.
      </p>
      <Link
        href="/api/presentation/download"
        className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
      >
        <Download className="w-5 h-5" />
        Download PPTX
      </Link>
      <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 text-left space-y-3 mt-8">
        <h2 className="font-semibold text-gray-900">Presentation Contents</h2>
        <ol className="space-y-2 text-sm text-gray-600">
          {[
            "Title Slide — YouthConnex Cameroon",
            "Problem Statement — Youth Unemployment in Cameroon",
            "IT Solution — Geospatial Opportunity Platform (YouthConnex)",
            "System Architecture Overview",
            "Use Case Diagram",
            "Sequence Diagram — Apply for Opportunity",
            "Class Diagram — Domain Model",
            "Key Features — Map, Filters, Apply Flow",
            "Database Schema (PostgreSQL + Prisma 7)",
            "Tech Stack & Implementation",
            "Impact & Next Steps",
          ].map((slide, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="text-green-600 font-bold shrink-0">{i + 1}.</span>
              {slide}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
