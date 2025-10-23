"use client";

import { useState, useEffect } from "react";
// Naye server actions ko import karein
import { getSeoData, updateSeoData } from "../../../lib/actions/genericActions";

// Tamam fields ke liye aek default state
const emptySeoData = {
  metaTitle: "",
  metaDescription: "",
  metaKeywords: "",
  canonicalUrl: "",
  ogTitle: "",
  ogDescription: "",
  ogImage: "",
  twitterTitle: "",
  twitterDescription: "",
  twitterImage: "",
  footerScripts: "",
  bodyScripts: "",
};

export default function SeoPage() {
  const [page, setPage] = useState("home");
  const [seoData, setSeoData] = useState(emptySeoData);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  // Jab bhi page select ho, database se naya data fetch karein
  useEffect(() => {
    const fetchSeoForPage = async () => {
      setLoading(true);
      setMessage("");
      const result = await getSeoData(page);
      if (result.success) {
        // Purane data ko default values ke sath merge karein taake koi field missing na ho
        setSeoData({ ...emptySeoData, ...result.data });
      } else {
        alert(result.error);
      }
      setLoading(false);
    };

    fetchSeoForPage();
  }, [page]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSeoData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("Saving...");
    // Form se data lene ke liye aek naya FormData object banayein
    const formData = new FormData(e.target);
    const result = await updateSeoData(formData);

    if (result.success) {
      setMessage(result.message);
    } else {
      setMessage(result.error || "An unknown error occurred.");
    }
  };

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 border-b pb-4">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
          SEO Management
        </h1>
        <div>
          <label
            htmlFor="page-selector"
            className="block text-sm font-medium text-gray-600 mb-1"
          >
            Editing SEO for Page:
          </label>
          <select
            id="page-selector"
            value={page}
            onChange={(e) => setPage(e.target.value)}
            className="w-full sm:w-auto mt-1 p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="home">Home</option>
            <option value="about">About</option>
            <option value="contact">Contact</option>
          </select>
        </div>
      </div>

      {loading ? (
        <p className="text-center text-gray-500 py-10">
          Loading data for &apos;{page}&apos; page...
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          <input type="hidden" name="page" value={page} />

          {/* === META TAGS SECTION === */}
          <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Meta Tags
            </h2>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="metaTitle"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Meta Title
                </label>
                <input
                  type="text"
                  id="metaTitle"
                  name="metaTitle"
                  value={seoData.metaTitle}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label
                  htmlFor="metaDescription"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Meta Description
                </label>
                <textarea
                  id="metaDescription"
                  name="metaDescription"
                  rows="3"
                  value={seoData.metaDescription}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                ></textarea>
              </div>
              <div>
                <label
                  htmlFor="metaKeywords"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Meta Keywords
                </label>
                <input
                  type="text"
                  id="metaKeywords"
                  name="metaKeywords"
                  value={seoData.metaKeywords}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label
                  htmlFor="canonicalUrl"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Canonical URL
                </label>
                <input
                  type="text"
                  id="canonicalUrl"
                  name="canonicalUrl"
                  value={seoData.canonicalUrl}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* === OPEN GRAPH TAGS SECTION === */}
          <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Open Graph Tags (for Social Media)
            </h2>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="ogTitle"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  OG Title
                </label>
                <input
                  type="text"
                  id="ogTitle"
                  name="ogTitle"
                  value={seoData.ogTitle}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label
                  htmlFor="ogDescription"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  OG Description
                </label>
                <textarea
                  id="ogDescription"
                  name="ogDescription"
                  rows="3"
                  value={seoData.ogDescription}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                ></textarea>
              </div>
              <div>
                <label
                  htmlFor="ogImage"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  OG Image URL
                </label>
                <input
                  type="text"
                  id="ogImage"
                  name="ogImage"
                  value={seoData.ogImage}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* === TWITTER CARD TAGS SECTION === */}
          <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Twitter Card Tags
            </h2>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="twitterTitle"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Twitter Title
                </label>
                <input
                  type="text"
                  id="twitterTitle"
                  name="twitterTitle"
                  value={seoData.twitterTitle}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label
                  htmlFor="twitterDescription"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Twitter Description
                </label>
                <textarea
                  id="twitterDescription"
                  name="twitterDescription"
                  rows="3"
                  value={seoData.twitterDescription}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                ></textarea>
              </div>
              <div>
                <label
                  htmlFor="twitterImage"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Twitter Image URL
                </label>
                <input
                  type="text"
                  id="twitterImage"
                  name="twitterImage"
                  value={seoData.twitterImage}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* === ADVANCED SCRIPTS SECTION === */}
          <div>
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              Advanced Scripts
            </h2>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="bodyScripts"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Body Scripts (e.g., JSON-LD Schema)
                </label>
                <textarea
                  id="bodyScripts"
                  name="bodyScripts"
                  rows="5"
                  value={seoData.bodyScripts}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg font-mono text-sm"
                ></textarea>
              </div>
              <div>
                <label
                  htmlFor="footerScripts"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Footer Scripts (e.g., Google Analytics, FB Pixel)
                </label>
                <textarea
                  id="footerScripts"
                  name="footerScripts"
                  rows="5"
                  value={seoData.footerScripts}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg font-mono text-sm"
                ></textarea>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end items-center gap-4">
            {message && (
              <p className="text-sm text-gray-600 animate-pulse">{message}</p>
            )}
            <button
              type="submit"
              className="bg-[#36478F] text-white font-semibold py-2.5 px-6 rounded-lg hover:bg-[#4F57C4]"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
