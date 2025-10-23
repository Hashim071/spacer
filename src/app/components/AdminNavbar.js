"use client";

import { useState, useEffect, useRef } from 'react';
import { Menu, UserCircle, LogOut } from 'lucide-react';
// ✅ YEH LINE THEEK KAR DI GAYI HAI
import { logout } from '../../lib/auth'; 

export default function AdminNavbar({ setSidebarOpen, user }) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Dropdown ke bahar click karne par usay band karne ka logic
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  return (
    <header className="p-4 sm:p-6 sticky top-0 bg-gray-50 z-20">
      <nav className="bg-white shadow-md rounded-lg p-4 flex justify-between items-center">
        {/* Left: menu + title */}
        <div className="flex items-center gap-3">
          <button
            className="lg:hidden text-[#36478F] hover:text-[#4F57C4]"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>
          <h1 className="text-lg sm:text-xl font-semibold text-gray-700">
            Dashboard
          </h1>
        </div>

        {/* Right: user info and dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-3 sm:gap-4 cursor-pointer"
          >
            <span className="font-medium text-gray-600 hidden sm:block">
              Welcome, {user?.name || 'Admin'}
            </span>
            <UserCircle className="w-7 h-7 sm:w-8 sm:h-8 text-gray-400" />
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-30">
              <form action={logout}>
                <button
                  type="submit"
                  className="w-full flex items-center gap-3 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Logout</span>
                </button>
              </form>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}