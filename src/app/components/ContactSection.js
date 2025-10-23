// src/app/components/ContactSection.js (FULLY UPDATED)

"use client";

import { useState, useRef } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import { submitContactForm } from "@/lib/actions/contactActions";

export default function ContactSection() {
  const [status, setStatus] = useState({
    submitting: false,
    message: null,
    error: null,
  });
  const formRef = useRef(null);

  // Form submit karne ke liye function
  async function handleFormSubmit(formData) {
    setStatus({ submitting: true, message: null, error: null });
    const result = await submitContactForm(formData);

    if (result.success) {
      setStatus({ submitting: false, message: result.message, error: null });
      formRef.current?.reset();
      setTimeout(() => {
        setStatus({ submitting: false, message: null, error: null });
      }, 3000);
    } else {
      setStatus({ submitting: false, message: null, error: result.error });
    }
  }

  return (
    <section className="bg-white py-20 px-6 sm:px-10 lg:px-20">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* ===== LEFT SIDE (UPDATED) ===== */}
          <div className="space-y-8">
            {/* Heading */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                Get in Touch
              </h2>
              <p className="mt-3 text-lg text-gray-600 max-w-md">
                Have a question or a project in mind? We&apos;d love to hear
                from you.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Mail size={20} className="text-[#36478F]" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Email</h4>
                  <a
                    href="mailto:admin@spacr.com"
                    className="text-gray-600 hover:underline"
                  >
                    admin@spacr.com
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <Phone size={20} className="text-[#36478F]" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Phone</h4>
                  <span className="text-gray-600">+92 123 4567890</span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <MapPin size={20} className="text-[#36478F]" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Office</h4>
                  <p className="text-gray-600">Islamabad, PAKISTAN</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: Contact Form (No Changes) */}
          <div className="bg-white p-8 rounded-lg shadow-lg border border-gray-100">
            <form action={handleFormSubmit} ref={formRef} className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  required
                  className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-[#36478F]"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Your Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john.doe@example.com"
                  required
                  className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-[#36478F]"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="How can we help you?"
                  required
                  rows="5"
                  className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-[#36478F]"
                ></textarea>
              </div>
              <button
                type="submit"
                className="block mx-auto bg-[#36478F] text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full shadow hover:bg-[#2b3873] transition text-base sm:text-lg"
                disabled={status.submitting}
              >
                {status.submitting ? "Sending..." : "Send Message"}
              </button>
            </form>
            {/* Success/Error Messages */}
            {status.message && (
              <p className="mt-4 text-sm text-green-600 text-center">
                {status.message}
              </p>
            )}
            {status.error && (
              <p className="mt-4 text-sm text-red-600 text-center">
                {status.error}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
