import Link from "next/link";
import { MapPin, ArrowRight, Wheat, HardHat, Stethoscope, Laptop, GraduationCap, ShoppingBag } from "lucide-react";

const sectors = [
  { icon: Wheat,        label: "Agriculture & cooperatives",   href: "/opportunities?sector=AGRICULTURE" },
  { icon: HardHat,      label: "Construction & public works",  href: "/opportunities?sector=CONSTRUCTION" },
  { icon: ShoppingBag,  label: "Services & informal sector",   href: "/opportunities?sector=SERVICES" },
  { icon: Laptop,       label: "Technology & digital",         href: "/opportunities?sector=TECHNOLOGY" },
  { icon: GraduationCap,label: "Education & training",         href: "/opportunities?sector=EDUCATION" },
  { icon: Stethoscope,  label: "Community health",             href: "/opportunities?sector=HEALTH" },
];

const recentCities = [
  "Yaoundé", "Douala", "Garoua", "Maroua",
  "Bamenda", "Bafoussam", "Buea", "Ngaoundéré",
];

export default function HomePage() {
  return (
    <div className="flex flex-col">

      {/* Hero */}
      <section className="bg-white border-b border-gray-100 px-6 py-16 sm:py-24">
        <div className="max-w-3xl mx-auto">
          <p className="text-green-600 font-medium text-sm mb-4 tracking-wide uppercase">
            For Cameroonian youth
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
            Jobs and opportunities,<br />
            shown on a map.
          </h1>
          <p className="mt-5 text-lg text-gray-500 max-w-xl leading-relaxed">
            YouthConnex shows you what's available near you — farm cooperatives,
            construction sites, state-funded projects, tech internships — pinned
            on a real map of Cameroon. No connections needed, just look.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/map"
              className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-5 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              Open the map
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/opportunities"
              className="inline-flex items-center gap-2 border border-gray-200 text-gray-700 font-medium px-5 py-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Browse list
            </Link>
          </div>
        </div>
      </section>

      {/* Where we have listings */}
      <section className="bg-gray-50 border-b border-gray-100 px-6 py-10">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
            Currently active in
          </p>
          <div className="flex flex-wrap gap-2">
            {recentCities.map((city) => (
              <span
                key={city}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-gray-200 rounded-full text-sm text-gray-600"
              >
                <MapPin className="w-3 h-3 text-green-500" />
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* What kind of work */}
      <section className="bg-white px-6 py-16 border-b border-gray-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl font-bold text-gray-900 mb-1">What kind of work</h2>
          <p className="text-gray-400 text-sm mb-8">
            From the fields to the office — all sectors, all regions.
          </p>
          <div className="grid sm:grid-cols-2 gap-3">
            {sectors.map(({ icon: Icon, label, href }) => (
              <Link
                key={label}
                href={href}
                className="flex items-center gap-3 px-4 py-3.5 rounded-lg border border-gray-100 hover:border-green-200 hover:bg-green-50 transition-colors group"
              >
                <div className="w-8 h-8 rounded-md bg-gray-50 group-hover:bg-green-100 flex items-center justify-center transition-colors shrink-0">
                  <Icon className="w-4 h-4 text-gray-400 group-hover:text-green-600 transition-colors" />
                </div>
                <span className="text-sm font-medium text-gray-700 group-hover:text-green-700 transition-colors">
                  {label}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-green-500 ml-auto transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How it works — plain text, no boxes */}
      <section className="px-6 py-16 bg-gray-50 border-b border-gray-100">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xl font-bold text-gray-900 mb-8">How it works</h2>
          <ol className="space-y-6">
            {[
              {
                n: "1",
                title: "Open the map",
                body: "You see Cameroon. Every pin is a real opportunity — a rice cooperative in Garoua, a road project in Yaoundé, a health relay post in Maroua.",
              },
              {
                n: "2",
                title: "Filter by what matters to you",
                body: "Pick your region, your sector, the type of work. The map updates instantly. No irrelevant listings from cities you've never been to.",
              },
              {
                n: "3",
                title: "Click and apply",
                body: "Open a listing, read the details, and send a short application message. The employer gets it directly. That's it.",
              },
            ].map((step) => (
              <li key={step.n} className="flex gap-5">
                <div className="w-8 h-8 rounded-full bg-green-100 text-green-700 font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                  {step.n}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{step.title}</p>
                  <p className="text-gray-500 text-sm mt-1 leading-relaxed">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Are you an employer / govt */}
      <section className="px-6 py-16 bg-white border-b border-gray-100">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              Are you hiring, or running a cooperative?
            </h2>
            <p className="text-gray-500 text-sm mt-2 max-w-sm">
              Post your opportunity once and it appears on the map for every young person
              searching in your area.
            </p>
          </div>
          <Link
            href="/post"
            className="shrink-0 inline-flex items-center gap-2 bg-gray-900 text-white font-semibold px-5 py-3 rounded-lg hover:bg-gray-700 transition-colors text-sm"
          >
            Post an opportunity
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Final nudge */}
      <section className="px-6 py-14 bg-green-700 text-white">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <p className="text-lg font-semibold max-w-sm">
            Don&apos;t wait for someone to tell you about a job that was posted last week.
          </p>
          <Link
            href="/auth/register"
            className="shrink-0 bg-white text-green-700 font-semibold px-5 py-3 rounded-lg hover:bg-green-50 transition-colors text-sm"
          >
            Create a free account
          </Link>
        </div>
      </section>

    </div>
  );
}
