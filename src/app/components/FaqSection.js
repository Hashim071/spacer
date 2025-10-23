// src/app/components/FaqSection.js
"use client"; // Client Component hai

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FaqSection({ allFaqs }) {
  const [activeFaqCategory, setActiveFaqCategory] = useState("traveller");
  const [openIndex, setOpenIndex] = useState(0);
  const [isFaqExpanded, setIsFaqExpanded] = useState(false);

  const handleFaqCategoryChange = (category) => {
    setActiveFaqCategory(category);
    setOpenIndex(0);
    setIsFaqExpanded(false);
  };

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const faqsForCategory = allFaqs?.[activeFaqCategory] || []; // Data check karein

  const displayedFaqs = isFaqExpanded
    ? faqsForCategory
    : faqsForCategory.slice(0, 4);

  return (
    <section className="bg-white py-20 px-6 sm:px-10 lg:px-20 font-poppins">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-start gap-12">
        {/* LEFT CONTENT */}
        <div className="lg:w-1/2">
          <p className="text-[#36478F] font-semibold mb-3 text-lg">FAQ</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            Frequently Asked <br /> Questions
          </h2>
          <p className="text-gray-500 mt-4 text-base sm:text-lg leading-relaxed">
            Still have questions? Read answers to frequently asked questions. For any other queries our team is just a message away!
          </p>
        </div>

        {/* RIGHT ACCORDION */}
        <div className="lg:w-1/2 w-full">
          {/* Category Buttons */}
          <div className="flex border-b-2 border-gray-200 mb-6">
            <button
              onClick={() => handleFaqCategoryChange("traveller")}
              className={`flex-1 py-3 text-lg font-semibold transition-all duration-300 ${
                activeFaqCategory === "traveller"
                  ? "text-[#36478F] border-b-2 border-[#36478F]"
                  : "text-gray-500 border-b-2 border-transparent hover:text-[#36478F]"
              }`}
            >
              Traveller
            </button>
            <button
              onClick={() => handleFaqCategoryChange("shopper")}
              className={`flex-1 py-3 text-lg font-semibold transition-all duration-300 ${
                activeFaqCategory === "shopper"
                  ? "text-[#36478F] border-b-2 border-[#36478F]"
                  : "text-gray-500 border-b-2 border-transparent hover:text-[#36478F]"
              }`}
            >
              Shopper
            </button>
          </div>

          {/* Accordion Items */}
          <div className="space-y-4">
            {displayedFaqs.map((faq, index) => (
              <div
                key={faq._id || index}
                className="border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center text-left px-5 py-4 focus:outline-none"
                >
                  <span className="font-semibold text-gray-900 text-base sm:text-lg">
                    {faq.question}
                  </span>
                  {openIndex === index ? (
                    <Minus className="w-5 h-5 text-gray-700" />
                  ) : (
                    <Plus className="w-5 h-5 text-gray-700" />
                  )}
                </button>
                {openIndex === index && (
                  <div className="px-5 pb-5 text-gray-600 text-sm sm:text-base border-t border-gray-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* "See More" / "Show Less" Button */}
          {faqsForCategory.length > 4 && (
            <div className="mt-6 text-center">
              <button
                onClick={() => setIsFaqExpanded(!isFaqExpanded)}
                className="text-[#36478F] font-semibold hover:underline"
              >
                {isFaqExpanded ? "Show Less" : "See More"}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}