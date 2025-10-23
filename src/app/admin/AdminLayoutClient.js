"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import AdminNavbar from "../components/AdminNavbar";

import {
  LayoutDashboard,
  Users,
  ShoppingCart,
  TrendingUp,
  Newspaper,
  X,
  Contact,
} from "lucide-react";

export default function AdminLayoutClient({ user, children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();

  const isActive = (href) => pathname === href;

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* ======= SIDEBAR OVERLAY (for mobile) ======= */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ======= SIDEBAR ======= */}
      <aside
        className={`fixed lg:static top-0 left-0 min-h-screen lg:h-auto w-64 bg-[#36478F] text-white flex flex-col p-4 shadow-lg transform transition-transform duration-300 z-40
        ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Logo + Close button */}
        <div className="flex items-center justify-between mb-6 lg:mb-8">
          <h2 className="text-2xl font-bold">Spacr Admin</h2>
          <button
            className="lg:hidden text-white hover:text-gray-200"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col space-y-2 mt-2">
          <Link
            href="/admin/dashboard"
            className={`flex items-center py-2.5 px-4 rounded-lg transition-colors ${
              isActive("/admin/dashboard")
                ? "bg-[#4F57C4]"
                : "hover:bg-[#4F57C4]"
            }`}
            onClick={() => setSidebarOpen(false)}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Dashboard
          </Link>

          <Link
            href="/admin/testimonials"
            className={`flex items-center py-2.5 px-4 rounded-lg transition-colors ${
              isActive("/admin/testimonials")
                ? "bg-[#4F57C4]"
                : "hover:bg-[#4F57C4]"
            }`}
            onClick={() => setSidebarOpen(false)}
          >
            <ShoppingCart className="w-5 h-5 mr-3" />
            Testimonials
          </Link>

          <Link
            href="/admin/faqs"
            className={`flex items-center py-2.5 px-4 rounded-lg transition-colors ${
              isActive("/admin/faqs") ? "bg-[#4F57C4]" : "hover:bg-[#4F57C4]"
            }`}
            onClick={() => setSidebarOpen(false)}
          >
            <Users className="w-5 h-5 mr-3" />
            FAQs
          </Link>

          <Link
            href="/admin/seo"
            className={`flex items-center py-2.5 px-4 rounded-lg transition-colors ${
              isActive("/admin/seo") ? "bg-[#4F57C4]" : "hover:bg-[#4F57C4]"
            }`}
            onClick={() => setSidebarOpen(false)}
          >
            <TrendingUp className="w-5 h-5 mr-3" />
            SEO
          </Link>

          <Link
            href="/admin/blogs"
            className={`flex items-center py-2.5 px-4 rounded-lg transition-colors ${
              isActive("/admin/blogs") ? "bg-[#4F57C4]" : "hover:bg-[#4F57C4]"
            }`}
            onClick={() => setSidebarOpen(false)}
          >
            <Newspaper className="w-5 h-5 mr-3" />
            Blogs
          </Link>

          <Link
            href="/admin/contact"
            className={`flex items-center py-2.5 px-4 rounded-lg transition-colors ${
              isActive("/admin/contact") ? "bg-[#4F57C4]" : "hover:bg-[#4F57C4]"
            }`}
            onClick={() => setSidebarOpen(false)}
          >
            <Contact className="w-5 h-5 mr-3" />
            Contact
          </Link>
        </nav>
      </aside>

      {/* ======= MAIN CONTENT ======= */}
      <div className="flex-1 flex flex-col w-full min-w-0">
        <AdminNavbar setSidebarOpen={setSidebarOpen} user={user} />

        <main className="flex-1 px-4 sm:px-6 pb-6 pt-2">{children}</main>

        <footer className="bg-[#36478F] text-white py-4 px-6 mt-auto shadow-inner">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
            <p className="text-sm opacity-90">
              © {new Date().getFullYear()} Spacr Admin Panel. All rights
              reserved.
            </p>
            <p className="text-xs opacity-80 mt-2 sm:mt-0">
              Managed by Spacr Team
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
