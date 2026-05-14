"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { Menu, X, LogOut, ExternalLink } from "lucide-react";

interface AdminHeaderProps {
  user: { name?: string | null; email?: string | null; image?: string | null };
}

export function AdminHeader({ user }: AdminHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-stone-200 z-50">
      <div className="h-full px-4 lg:px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden text-stone-600"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">G</span>
            </div>
            <div>
              <h1 className="text-sm font-bold text-stone-900">Ghalia</h1>
              <p className="text-[10px] text-stone-400 -mt-0.5">Admin Panel</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/"
            target="_blank"
            className="hidden sm:flex items-center gap-1.5 text-xs text-stone-500 hover:text-amber-600 transition-colors"
          >
            <ExternalLink size={14} />
            View Store
          </Link>
          <div className="h-6 w-px bg-stone-200 hidden sm:block" />
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-xs font-semibold text-stone-600">
              {user.name?.charAt(0) || "A"}
            </div>
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-stone-900">{user.name || "Admin"}</p>
              <p className="text-xs text-stone-400">{user.email}</p>
            </div>
          </div>
          <button
            onClick={() => signOut({ callbackUrl: "/login" })}
            className="p-2 text-stone-400 hover:text-red-500 transition-colors"
            title="Sign Out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-stone-200 shadow-lg">
          <div className="p-4 space-y-1">
            {[
              { name: "Dashboard", href: "/admin" },
              { name: "Products", href: "/admin/products" },
              { name: "Orders", href: "/admin/orders" },
              { name: "Artisans", href: "/admin/artisans" },
              { name: "Reviews", href: "/admin/reviews" },
              { name: "Custom Orders", href: "/admin/custom-orders" },
              { name: "Newsletter", href: "/admin/newsletter" },
              { name: "Settings", href: "/admin/settings" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 rounded-lg text-sm text-stone-600 hover:bg-stone-50"
              >
                {item.name}
              </Link>
            ))}
            <hr className="my-2 border-stone-200" />
            <Link href="/" className="block px-3 py-2 rounded-lg text-sm text-amber-600 hover:bg-amber-50">
              View Store
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
