"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import AuthModal from "./AuthModal";

export default function Navbar({
  onHowItWorksClick,
  onSafetyClick,
  onContactClick,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const navClasses =
    "fixed top-6 left-0 right-0 w-full flex justify-center z-50";
    const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <nav className={navClasses}>
      <div
        className="bg-[#36478F] text-white py-3 px-8 rounded-full shadow-md flex items-center justify-between
                   w-[90%] md:w-[80%] max-w-6xl"
      >
        {/* Left Links */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/" className="font-medium hover:opacity-80">
            About
          </Link>
          <button
            onClick={onHowItWorksClick}
            className="font-medium hover:opacity-80"
          >
            How spacr works?
          </button>
          <button
            onClick={onSafetyClick}
            className="font-medium hover:opacity-80"
          >
            Safety & Trust
          </button>
        </div>

        {/* Center Icon */}
        <div className="flex items-center justify-center">
          <div className="bg-white/10 p-2 rounded-full border border-white/30 flex items-center justify-center">
            <Image
              src="/nav.png"
              alt="Navigation Icon"
              width={24}
              height={24}
              className="object-contain"
            />
          </div>
        </div>

        {/* Right Buttons */}
        <div className="hidden md:flex items-center gap-6">
          {/* ✅ 2. 'Link' ko 'button' se replace karein aur 'onClick' add karein */}
          <button
            onClick={onContactClick}
            className="bg-[#FCD830] text-[#36478F] px-5 py-2 rounded-full font-semibold shadow hover:brightness-95 transition"
          >
            Contact
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-[#FCD830] text-[#36478F] px-5 py-2 rounded-full font-semibold shadow hover:brightness-95 transition"
          >
            Login
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden flex items-center justify-center text-white"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Modal ko yahan render karein (jab isModalOpen true ho) */}
      {isModalOpen && (
        <AuthModal
          onClose={() => setIsModalOpen(false)}
          onLoginSuccess={() => setIsLoggedIn(true)}
        />
      )}
      {/* Mobile Dropdown Canvas */}
      {isOpen && (
        <div className="absolute top-20 w-[90%] md:w-[80%] bg-[#36478F] text-white rounded-2xl shadow-xl flex flex-col items-center py-6 animate-slideDown">
          <Link
            href="/about"
            className="py-2 text-lg hover:text-[#FCD830] transition"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <button
            onClick={() => {
              onHowItWorksClick();
              setIsOpen(false);
            }}
            className="py-2 text-lg hover:text-[#FCD830] transition"
          >
            How spacr works?
          </button>
          <button
            onClick={() => {
              onSafetyClick();
              setIsOpen(false);
            }}
            className="py-2 text-lg hover:text-[#FCD830] transition"
          >
            Safety & Trust
          </button>
          <div className="border-t border-white/20 w-3/4 my-4"></div>

          {/* ✅ 3. Mobile ke liye bhi 'Link' ko 'button' se replace karein */}
          <button
            onClick={() => {
              onContactClick();
              setIsOpen(false);
            }}
            className="mt-3 bg-[#FCD830] text-[#36478F] px-6 py-2 rounded-full font-semibold hover:brightness-95 transition"
          >
            Contact
          </button>
        </div>
      )}
    </nav>
  );
}
