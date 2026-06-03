"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MapPin, Menu, X, LogIn, LogOut, User, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/map", label: "Explore Map" },
  { href: "/opportunities", label: "Opportunities" },
  { href: "/post", label: "Post Opportunity" },
];

interface NavbarProps {
  session: { name: string; role: string } | null;
}

export default function Navbar({ session }: NavbarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold text-green-700 text-lg">
            <MapPin className="w-6 h-6 text-green-600" />
            YouthConnex
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors",
                  pathname === link.href
                    ? "bg-green-50 text-green-700"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth actions */}
          <div className="hidden md:flex items-center gap-2">
            {session ? (
              <>
                <Link
                  href="/dashboard"
                  className="flex items-center gap-1 text-sm text-gray-700 hover:text-green-700 px-3 py-2 rounded-md"
                >
                  <User className="w-4 h-4" />
                  {session.name}
                </Link>
                <form action="/api/auth/logout" method="POST">
                  <button
                    type="submit"
                    className="flex items-center gap-1 text-sm text-red-600 hover:text-red-700 px-3 py-2 rounded-md hover:bg-red-50"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </form>
              </>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="flex items-center gap-1 text-sm text-gray-700 hover:text-green-700 px-3 py-2 rounded-md"
                >
                  <LogIn className="w-4 h-4" />
                  Login
                </Link>
                <Link
                  href="/auth/register"
                  className="flex items-center gap-1 text-sm bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                >
                  <Plus className="w-4 h-4" />
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-md text-gray-600 hover:bg-gray-50"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-4 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "block px-3 py-2 rounded-md text-sm font-medium",
                pathname === link.href
                  ? "bg-green-50 text-green-700"
                  : "text-gray-600 hover:bg-gray-50"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-gray-100 flex flex-col gap-1">
            {session ? (
              <Link href="/dashboard" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm text-gray-700">
                Dashboard ({session.name})
              </Link>
            ) : (
              <>
                <Link href="/auth/login" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm text-gray-700">Login</Link>
                <Link href="/auth/register" onClick={() => setOpen(false)} className="block px-3 py-2 text-sm bg-green-600 text-white rounded-md text-center">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
