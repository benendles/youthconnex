import { NextResponse } from "next/server";
import PptxGenJS from "pptxgenjs";

const GREEN = "166534";
const DARK = "1F2937";
const LIGHT_GREEN = "DCFCE7";
const WHITE = "FFFFFF";

function addSlide(pptx: PptxGenJS, title: string, bullets: string[], accent = GREEN) {
  const slide = pptx.addSlide();

  // Background
  slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: "100%", h: 1.2, fill: { color: accent } });

  // Title
  slide.addText(title, {
    x: 0.4, y: 0.2, w: 9.2, h: 0.8,
    fontSize: 24, bold: true, color: WHITE, fontFace: "Calibri",
  });

  // Bullets
  bullets.forEach((b, i) => {
    const isHeader = b.startsWith("##");
    const text = isHeader ? b.replace("## ", "") : b;
    slide.addText(isHeader ? text : `• ${text}`, {
      x: isHeader ? 0.4 : 0.7,
      y: 1.4 + i * 0.55,
      w: 9.2,
      h: 0.5,
      fontSize: isHeader ? 16 : 14,
      bold: isHeader,
      color: isHeader ? accent : DARK,
      fontFace: "Calibri",
    });
  });

  return slide;
}

export async function GET() {
  const pptx = new PptxGenJS();
  pptx.layout = "LAYOUT_WIDE";

  // ── Slide 1: Title ──────────────────────────────────
  {
    const s = pptx.addSlide();
    s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: "100%", h: "100%", fill: { color: GREEN } });
    s.addText("YouthConnex", {
      x: 1, y: 1.5, w: 11, h: 1.2,
      fontSize: 48, bold: true, color: WHITE, fontFace: "Calibri", align: "center",
    });
    s.addText("Cameroon", {
      x: 1, y: 2.7, w: 11, h: 0.7,
      fontSize: 28, color: "A7F3D0", fontFace: "Calibri", align: "center",
    });
    s.addText("Geospatial Youth Opportunity Platform", {
      x: 1, y: 3.5, w: 11, h: 0.6,
      fontSize: 18, color: "D1FAE5", fontFace: "Calibri", align: "center",
    });
    s.addText("National Youth Day — IT Solution Proposal", {
      x: 1, y: 4.4, w: 11, h: 0.5,
      fontSize: 14, color: "6EE7B7", fontFace: "Calibri", align: "center",
    });
  }

  // ── Slide 2: Problem Statement ──────────────────────
  addSlide(pptx, "Problem Statement", [
    "## Youth Unemployment Crisis in Cameroon",
    "High youth unemployment and underemployment rate nationwide",
    "Lack of visibility of local economic opportunities (agriculture, construction, cooperatives)",
    "Youth unaware of state-funded labour-intensive works projects in their locality",
    "Informal sector opportunities not accessible or searchable",
    "Geographic mismatch: youth in one area unaware of jobs 20km away",
    "## Root Cause",
    "No centralised, geographic platform connecting youth to LOCAL opportunities",
  ]);

  // ── Slide 3: The Solution ───────────────────────────
  addSlide(pptx, "Solution 3: YouthConnex — Geospatial Mapping Tool", [
    "## Concept",
    "Interactive map-based web application showing opportunities pinned on the map",
    "Covers all 10 regions of Cameroon with city-level granularity",
    "## What it does",
    "Youth explore a Mapbox map, filter by sector and region, click a pin for details",
    "Employers, cooperatives, and government bodies post opportunities with location",
    "State-funded projects clearly highlighted with gold star markers",
    "One-click application submission from the map detail panel",
    "## Technology",
    "Built with Next.js 16, Mapbox GL JS, PostgreSQL, Prisma 7, TypeScript",
  ]);

  // ── Slide 4: Architecture ───────────────────────────
  addSlide(pptx, "System Architecture", [
    "## Frontend (Next.js 16 — App Router)",
    "Landing page, Map view, Opportunities list, Auth pages, Dashboard",
    "react-map-gl wrapping Mapbox GL JS for the interactive map",
    "## Backend (API Routes + Server Actions)",
    "REST API: /api/opportunities, /api/applications, /api/auth/*",
    "JWT session management with jose, bcryptjs for passwords",
    "## Database (PostgreSQL + Prisma 7)",
    "Models: User, Opportunity, Application with relational constraints",
    "Prisma 7 config-based datasource (prisma.config.ts)",
    "## Infrastructure",
    "Environment-based Mapbox token, database URL via .env",
  ]);

  // ── Slide 5: Use Case Diagram ───────────────────────
  addSlide(pptx, "Use Case Diagram", [
    "## Actors",
    "Youth / Job Seeker — browses map, views details, applies",
    "Employer / Government — registers, posts opportunities",
    "Admin — manages users and platform content",
    "Mapbox GL (external system) — renders map tiles",
    "## Main Use Cases",
    "Register & Login  |  Browse Map & Filter  |  View Opportunity",
    "Apply for Opportunity  |  Post Opportunity  |  Manage Applications",
    "Manage Users & Content (Admin only)",
  ]);

  // ── Slide 6: Sequence Diagram ───────────────────────
  addSlide(pptx, "Sequence Diagram — Apply for Opportunity", [
    "Youth → Browser: Open /map",
    "Browser → Next.js API: GET /api/opportunities",
    "Next.js API → PostgreSQL: SELECT opportunities WHERE active=true",
    "PostgreSQL → API: Return rows[]",
    "API → Browser: JSON { opportunities }",
    "Browser → Mapbox GL: renderMarkers(opportunities)",
    "Mapbox GL → Browser: Display pins on Cameroon map",
    "Youth → Browser: Click marker — fetch /api/opportunities/:id",
    "Youth → Browser: Submit application (POST /api/applications)",
    "API → DB: INSERT INTO applications — 201 Created",
  ]);

  // ── Slide 7: Class Diagram ──────────────────────────
  addSlide(pptx, "Class Diagram — Domain Model", [
    "## User  (id, name, email, password, role: Role, region, city)",
    "Methods: register(), login(), updateProfile()",
    "## Opportunity  (id, title, description, sector: Sector, type: OpportunityType,",
    "  latitude, longitude, city, region, slots, deadline, isStateFunded)",
    "Methods: create(), deactivate()",
    "## Application  (id, userId, opportunityId, message, status: ApplicationStatus)",
    "Methods: submit(), updateStatus()",
    "## Enumerations",
    "Role: YOUTH | EMPLOYER | GOVERNMENT | ADMIN",
    "Sector: AGRICULTURE | CONSTRUCTION | SERVICES | TECHNOLOGY | … (8 values)",
    "ApplicationStatus: PENDING | REVIEWED | ACCEPTED | REJECTED",
  ]);

  // ── Slide 8: Key Features ───────────────────────────
  addSlide(pptx, "Key Features", [
    "## Interactive Mapbox Map",
    "Colour-coded sector markers, zoom/pan, satellite toggle, map legend",
    "## Filtering",
    "Filter by Sector, Region, Opportunity Type simultaneously",
    "## Opportunity Detail Panel",
    "Slides in on marker click: title, employer, slots, deadline, contact, apply button",
    "## Application Flow",
    "Optional cover message, duplicate prevention, real-time status tracking",
    "## Role-based Access",
    "Youth: browse & apply | Employer/Govt: post | Admin: manage all",
  ]);

  // ── Slide 9: Database Schema ────────────────────────
  addSlide(pptx, "Database Schema (PostgreSQL + Prisma 7)", [
    "## Table: users",
    "id (cuid PK), name, email (unique), password (hashed), role, phone, region, city",
    "## Table: opportunities",
    "id, title, description, sector, type, region, city, latitude, longitude,",
    "slots, deadline, contactEmail, contactPhone, isStateFunded, employerId (FK→users)",
    "## Table: applications",
    "id, userId (FK→users), opportunityId (FK→opportunities),",
    "message, status (PENDING|REVIEWED|ACCEPTED|REJECTED)",
    "## Key constraints",
    "UNIQUE(userId, opportunityId) — prevents duplicate applications",
  ]);

  // ── Slide 10: Tech Stack ────────────────────────────
  addSlide(pptx, "Tech Stack & Implementation", [
    "Next.js 16 (App Router, Server Actions, Server Components)",
    "TypeScript — fully typed throughout",
    "Mapbox GL JS v3 + react-map-gl v8 for interactive mapping",
    "PostgreSQL as relational database engine",
    "Prisma 7 ORM — type-safe queries, schema migrations",
    "jose — JWT session management (httpOnly cookies)",
    "bcryptjs — secure password hashing (12 rounds)",
    "Tailwind CSS v4 — utility-first styling",
    "Lucide React — consistent icon set",
    "pptxgenjs — programmatic PowerPoint generation",
  ]);

  // ── Slide 11: Impact ────────────────────────────────
  addSlide(pptx, "Expected Impact & Next Steps", [
    "## Impact",
    "Makes informal-sector and local opportunities visible and searchable",
    "Bridges geographic gap — youth find opportunities in their region",
    "State projects get better uptake through visibility",
    "Reduces frustration by showing what already exists locally",
    "## Next Steps",
    "1. Deploy to Vercel with production PostgreSQL (Neon / Supabase)",
    "2. Obtain Mapbox production token — configure access controls",
    "3. Onboard government ministries to post state-funded projects",
    "4. Add SMS notifications via Twilio for rural youth without internet",
    "5. Add mobile-first PWA for offline-capable map browsing",
  ]);

  // Generate buffer
  const buffer = (await pptx.write({ outputType: "nodebuffer" })) as unknown as ArrayBuffer;

  return new Response(buffer, {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "Content-Disposition": 'attachment; filename="YouthConnex_Presentation.pptx"',
    },
  });
}
