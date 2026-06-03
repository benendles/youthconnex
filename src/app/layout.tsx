import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { getSession } from "@/lib/auth";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });

export const metadata: Metadata = {
  title: "YouthConnex Cameroon — Find Local Opportunities",
  description:
    "Interactive geospatial platform connecting Cameroonian youth to jobs, cooperatives, internships and state-funded projects near them.",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900">
        <Navbar session={session ? { name: session.name, role: session.role } : null} />
        <main className="flex-1">{children}</main>
        <footer className="bg-white border-t border-gray-200 py-6 text-center text-sm text-gray-500">
          © 2024 YouthConnex Cameroon — Connecting Youth to Opportunity
        </footer>
      </body>
    </html>
  );
}
