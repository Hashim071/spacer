// File: src/app/create-order/page.js
"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation"; // ✅ useSearchParams import karein
import Image from "next/image";
import { RefreshCw, Upload, Home, ChevronDown, Info } from "lucide-react";
import Link from "next/link";
import Navbar from "../components/Navbar";

// Data for the stepper component
const steps = [
  { id: 1, title: "Product Details", subtitle: "Provide your product details" },
  {
    id: 2,
    title: "Delivery Details",
    subtitle: "Provide your delivery details",
  },
  { id: 3, title: "Summary", subtitle: "Provide summary of your details" },
];

// =============== STEP 1 COMPONENT (CORRECTED) ===============
const ProductDetailsStep = ({ onNext }) => {
  const searchParams = useSearchParams();

  const [formData, setFormData] = useState({
    productLink: "",
    productName: "",
    imageUrl: "/placeholder.png",
    price: "",
    quantity: 1,
    productDetails: "",
  });

  useEffect(() => {
    const data = {
      productLink: searchParams.get("productLink") || "",
      productName: searchParams.get("title") || "",
      imageUrl: searchParams.get("imageUrl") || "/placeholder.png",
      price: searchParams.get("price") || "",
      productDetails: searchParams.get("description") || "",
    };
    setFormData((prev) => ({ ...prev, ...data }));
  }, [searchParams]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  return (
    // ✅ Yahan '...' ki jagah poori className likhi hai
    <div className="bg-white mt-20 p-6 sm:p-8 rounded-lg shadow-md animate-fade-in">
      <h2 className="text-2xl font-bold mb-6">Product Details</h2>
      <form
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
      >
        {/* Product Link */}
        <div>
          {/* ✅ Yahan '...' ki jagah poori className likhi hai */}
          <label
            htmlFor="productLink"
            className="block text-sm font-medium text-gray-600 mb-1"
          >
            Product Link
          </label>
          {/* ✅ Yahan '...' ki jagah poori className likhi hai */}
          <div className="flex items-center gap-2">
            <input
              type="url"
              id="productLink"
              value={formData.productLink}
              onChange={handleChange}
              // ✅ Yahan '...' ki jagah poori className likhi hai
              className="flex-grow w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#36478F] focus:border-[#36478F]"
            />
            <button
              type="button"
              className="p-3 bg-[#36478F] text-white rounded-full hover:bg-[#4F57C4] transition flex-shrink-0"
            >
              <RefreshCw size={20} />
            </button>
          </div>
        </div>

        {/* Product Name */}
        <div>
          <label
            htmlFor="productName"
            className="block text-sm font-medium text-gray-600 mb-1"
          >
            Product Name
          </label>
          <input
            type="text"
            id="productName"
            value={formData.productName}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#36478F] focus:border-[#36478F]"
          />
        </div>

        {/* Product Image */}
        <div>
          <label className="block text-sm font-medium text-gray-600 mb-1">
            Product Image
          </label>
          <div className="flex gap-4">
            <div className="w-32 h-32 relative border border-gray-300 rounded-md overflow-hidden flex-shrink-0">
              <Image
                src={formData.imageUrl}
                alt="Product Image"
                layout="fill"
                objectFit="contain"
                className="p-2"
                unoptimized={true}
              />
            </div>
            <div className="flex-grow w-full flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-md text-gray-400 cursor-pointer hover:bg-gray-50 transition-colors">
              <Upload size={24} />
              <span className="text-sm mt-1">Upload image</span>
            </div>
          </div>
        </div>

        {/* Price and Quantity */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label
              htmlFor="price"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Price on website
            </label>
            <input
              type="text"
              id="price"
              value={formData.price}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#36478F] focus:border-[#36478F]"
            />
          </div>
          <div className="flex-1">
            <label
              htmlFor="quantity"
              className="block text-sm font-medium text-gray-600 mb-1"
            >
              Quantity
            </label>
            <input
              type="number"
              id="quantity"
              value={formData.quantity}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#36478F] focus:border-[#36478F]"
            />
          </div>
        </div>

        {/* Product Details */}
        <div>
          <label
            htmlFor="productDetails"
            className="block text-sm font-medium text-gray-600 mb-1"
          >
            Product Details
          </label>
          <textarea
            id="productDetails"
            rows="4"
            value={formData.productDetails}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#36478F] focus:border-[#36478F] resize-none"
          ></textarea>
        </div>

        {/* ... baaqi form with box toggle waisa hi rahega ... */}

        <div className="flex justify-end items-center gap-4 pt-4">
          <button
            type="submit"
            className="bg-[#36478F] text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#4F57C4] transition shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#36478F]"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

// =============== STEP 2 COMPONENT ===============
const DeliveryDetailsStep = ({ onNext, onPrevious }) => {
  return (
    <div className="bg-white mt-20 p-6 sm:p-8 rounded-lg shadow-md animate-fade-in">
      <h2 className="text-2xl font-bold mb-6">
        Confirm Delivery City and Date
      </h2>
      <form
        className="space-y-6"
        onSubmit={(e) => {
          e.preventDefault();
          onNext();
        }}
      >
        {/* Delivery Route */}
        <div className="space-y-4">
          <label className="block text-sm font-medium text-gray-600">
            Delivery route
          </label>
          <div>
            <input
              type="text"
              id="deliver-from"
              defaultValue="United States of America"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#36478F] focus:border-[#36478F]"
              placeholder="Deliver from"
            />
          </div>
          <div>
            <input
              type="text"
              id="deliver-to"
              defaultValue="United Kingdom"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#36478F] focus:border-[#36478F]"
              placeholder="Deliver to"
            />
          </div>
          <p className="text-xs text-gray-500">
            A spacr traveler going to your city will deliver your order. Enter
            the country your order is coming from and which city you want it to
            be delivered to.
          </p>
        </div>

        {/* Wait Time */}
        <div>
          <label
            htmlFor="wait-time"
            className="block text-sm font-medium text-gray-600 mb-1"
          >
            How long are you willing to wait?
          </label>
          <div className="relative">
            <select
              id="wait-time"
              className="w-full appearance-none px-4 py-2 border border-gray-300 rounded-md focus:ring-1 focus:ring-[#36478F] focus:border-[#36478F] bg-white"
              defaultValue="Upto a month"
            >
              <option>Upto a week</option>
              <option>Upto 2 weeks</option>
              <option>Upto a month</option>
              <option>More than a month</option>
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            The longer period you are ready to wait the more offers you receive
            and can choose from.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end items-center gap-4 pt-4">
          <button
            type="button"
            onClick={onPrevious}
            className="bg-white text-gray-800 font-semibold px-8 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition shadow-sm"
          >
            Previous
          </button>
          <button
            type="submit"
            className="bg-[#36478F] text-white font-semibold px-8 py-3 rounded-lg hover:bg-[#4F57C4] transition shadow-md"
          >
            Next
          </button>
        </div>
      </form>
    </div>
  );
};

// =============== STEP 3 COMPONENT ===============
const SummaryStep = ({ onPrevious }) => {
  const SummaryRow = ({
    label,
    value,
    valueClass = "text-gray-800",
    isLink = false,
  }) => (
    <div className="flex justify-between items-center text-sm">
      <p className="text-gray-500">{label}</p>
      {isLink ? (
        <Link href="#" className="text-blue-600 underline hover:text-blue-800">
          {value}
        </Link>
      ) : (
        <p className={`font-medium ${valueClass}`}>{value}</p>
      )}
    </div>
  );

  // Helper for rows with info icons
  const FeeRow = ({ label, value }) => (
    <div className="flex justify-between items-center text-sm">
      <div className="flex items-center gap-1 text-gray-500">
        <span>{label}</span>
        <Info size={14} className="cursor-pointer" />
      </div>
      <p className="font-medium text-gray-800">{value}</p>
    </div>
  );

  return (
    <div className="bg-white mt-20 p-6 sm:p-8 rounded-lg shadow-md animate-fade-in">
      <h2 className="text-2xl font-bold mb-6 text-center md:text-left">
        Your order summary
      </h2>

      {/* Traveler Info */}
      <div className="flex flex-col items-center gap-2 text-center bg-gray-50 p-4 rounded-lg mb-6">
        <Image
          src="/profile.png"
          alt="Verified Traveler"
          width={48}
          height={48}
          className="rounded-full border-2 border-blue-200"
        />
        <p className="text-sm text-gray-600">
          <span className="text-blue-600 font-semibold">
            One Verified Traveler
          </span>{" "}
          is ready to deliver
          <br />
          your item to <span className="font-semibold">United Kingdom</span>.
        </p>
      </div>

      {/* Main Details sections */}
      <div className="space-y-6">
        <div className="bg-gray-50 p-4 rounded-lg space-y-3">
          <SummaryRow label="Deliver from" value="United States of America" />
          <SummaryRow label="Deliver to" value="United Kingdom" />
          <SummaryRow label="Deliver before" value="January 2nd, 2026" />
        </div>

        <div className="bg-gray-50 p-4 rounded-lg space-y-3">
          <SummaryRow label="Quantity" value="1" />
          <SummaryRow label="Packaging" value="Without Box" />
          <SummaryRow label="Where to Buy" value="www.amazon.uk.com" isLink />
        </div>

        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="font-semibold mb-2">Product Details</p>
          <p className="text-xs text-gray-600 leading-relaxed">
            Ring Battery Video Doorbell (2024 release) | DIY Wireless Video
            Doorbell Camera | Head-to-Toe View, HD Video | Easy to install (5
            min) | With Built-in Battery | 30-day free trial of Ring Home -
            Amazon.co.uk: Everything Else
          </p>
        </div>
      </div>

      {/* Cost Breakdown */}
      <div className="mt-8 space-y-3 border-t pt-6">
        <FeeRow label="Product Price" value="$53.89" />
        <FeeRow label="US Sales tax" value="$4.21" />
        <FeeRow label="Traveler reward" value="$13.89" />
        <FeeRow label="Grabr fee" value="$3.89" />
        <FeeRow label="Payment Processing" value="$3.89" />
        <div className="flex justify-between items-center text-base font-bold pt-3 border-t mt-3">
          <div className="flex items-center gap-1">
            <span>Estimated Total</span>
            <Info size={16} className="cursor-pointer text-gray-500" />
          </div>
          <p>$74.89</p>
        </div>
      </div>

      {/* Action and Disclaimer */}
      <div className="mt-8">
        <button
          type="button"
          className="w-full bg-[#36478F] text-white font-semibold py-3 rounded-lg hover:bg-[#4F57C4] transition shadow-md"
        >
          Request Delivery Offers
        </button>

        <button
          type="button"
          onClick={onPrevious}
          className="bg-white mt-10 text-gray-800 font-semibold px-8 py-3 rounded-lg border border-gray-300 hover:bg-gray-100 transition shadow-sm"
        >
          Previous
        </button>
        <p className="text-xs text-gray-500 mt-4 text-center">
          By publishing my order, I agree to spacr&apos;s Terms of Use. I
          understand that if the product price is incorrect, my order may be
          canceled.
        </p>
      </div>
    </div>
  );
};

// =============== MAIN PAGE COMPONENT ===============
export default function CreateOrderPage() {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length));
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <ProductDetailsStep onNext={handleNext} />;
      case 2:
        return (
          <DeliveryDetailsStep
            onNext={handleNext}
            onPrevious={handlePrevious}
          />
        );
      case 3:
        return <SummaryStep onPrevious={handlePrevious} />;
      default:
        return <ProductDetailsStep onNext={handleNext} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Navbar />
      {/* ================= MAIN CONTENT ================= */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16">
          {/* ===== STEPPER SIDEBAR ===== */}
          <aside className="w-full md:w-1/4 mt-20">
            <div className="relative">
              <div
                className="absolute left-4 top-4 bottom-4 w-0.5 bg-gray-200"
                aria-hidden="true"
              ></div>
              <ul className="space-y-8">
                {steps.map((step) => (
                  <li key={step.id} className="relative flex items-start">
                    <div className="flex items-center h-8">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors
                          ${
                            currentStep >= step.id
                              ? "bg-[#36478F] text-white"
                              : "bg-gray-200 text-gray-500"
                          }`}
                      >
                        {step.id}
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="font-semibold text-gray-800">
                        {step.title}
                      </h4>
                      <p className="text-sm text-gray-500">{step.subtitle}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* ===== FORM SECTION (Dynamically renders the current step) ===== */}
          <section className="w-full md:w-3/4">{renderStep()}</section>
        </div>
      </main>
    </div>
  );
}
