"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, PlusCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CAMEROON_REGIONS, CAMEROON_CITIES, SECTOR_LABELS, TYPE_LABELS } from "@/lib/utils";

export default function PostOpportunityPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "", description: "", sector: "AGRICULTURE", type: "JOB",
    region: "", city: "", latitude: "", longitude: "",
    slots: "1", deadline: "", contactEmail: "", contactPhone: "",
    isStateFunded: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const set = (k: string) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  function handleCitySelect(e: React.ChangeEvent<HTMLSelectElement>) {
    const cityData = CAMEROON_CITIES.find((c) => c.city === e.target.value);
    if (cityData) {
      setForm((f) => ({
        ...f,
        city: cityData.city,
        region: cityData.region,
        latitude: String(cityData.lat),
        longitude: String(cityData.lng),
      }));
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    if (!form.latitude || !form.longitude) {
      setError("Please select a city to set the location coordinates.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/opportunities", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, employerId: "demo-employer-id" }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Failed to post opportunity"); return; }
      router.push("/opportunities");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <PlusCircle className="w-6 h-6 text-green-600" />
          Post an Opportunity
        </h1>
        <p className="text-gray-500 mt-1">
          Share a job, cooperative, internship, or state project with Cameroonian youth.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8">
        {error && (
          <div className="mb-5 p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">{error}</div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-1.5">
            <Label htmlFor="title">Title *</Label>
            <Input id="title" placeholder="e.g. Seasonal farm workers needed — rice harvest" value={form.title} onChange={set("title")} required />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="description">Description *</Label>
            <textarea
              id="description"
              rows={4}
              placeholder="Describe the opportunity, requirements, and what applicants can expect..."
              value={form.description}
              onChange={set("description")}
              required
              className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="sector">Sector *</Label>
              <select id="sector" value={form.sector} onChange={set("sector")} required
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                {Object.entries(SECTOR_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="type">Type *</Label>
              <select id="type" value={form.type} onChange={set("type")} required
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                {Object.entries(TYPE_LABELS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select>
            </div>
          </div>

          {/* Location */}
          <div className="space-y-1.5">
            <Label>Location *</Label>
            <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg border border-green-100 text-sm text-green-700 mb-2">
              <MapPin className="w-4 h-4 shrink-0" />
              Select a city to auto-fill region and map coordinates
            </div>
            <select
              onChange={handleCitySelect}
              defaultValue=""
              className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="" disabled>Select a city...</option>
              {CAMEROON_CITIES.map((c) => (
                <option key={c.city} value={c.city}>{c.city} — {c.region}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="region">Region</Label>
              <select id="region" value={form.region} onChange={set("region")}
                className="flex h-10 w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500">
                <option value="">Select region</option>
                {CAMEROON_REGIONS.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="city-text">City</Label>
              <Input id="city-text" placeholder="City name" value={form.city} onChange={set("city")} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="latitude">Latitude</Label>
              <Input id="latitude" placeholder="e.g. 3.848" value={form.latitude} onChange={set("latitude")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="longitude">Longitude</Label>
              <Input id="longitude" placeholder="e.g. 11.502" value={form.longitude} onChange={set("longitude")} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="slots">Number of Slots</Label>
              <Input id="slots" type="number" min="1" value={form.slots} onChange={set("slots")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="deadline">Application Deadline</Label>
              <Input id="deadline" type="date" value={form.deadline} onChange={set("deadline")} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="contactEmail">Contact Email</Label>
              <Input id="contactEmail" type="email" placeholder="contact@example.com" value={form.contactEmail} onChange={set("contactEmail")} />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contactPhone">Contact Phone</Label>
              <Input id="contactPhone" type="tel" placeholder="+237 6XX XXX XXX" value={form.contactPhone} onChange={set("contactPhone")} />
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-lg border border-gray-200">
            <input
              id="isStateFunded"
              type="checkbox"
              checked={form.isStateFunded}
              onChange={(e) => setForm((f) => ({ ...f, isStateFunded: e.target.checked }))}
              className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
            />
            <Label htmlFor="isStateFunded" className="cursor-pointer">
              This is a <strong>State-funded</strong> / labour-intensive works project
            </Label>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Posting...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <PlusCircle className="w-4 h-4" />
                Post Opportunity
              </span>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
