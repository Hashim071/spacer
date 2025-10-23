// src/app/page.js (FULLY UPDATED AND CORRECTED)

"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  Play,
  Plane,
  ChevronLeft,
  ChevronRight,
  X,
  ShieldCheck,
  Ban,
  UserCheck,
  Scale,
  Plus,
  Minus,
  ArrowRight,
} from "lucide-react";

import { useRef, useState, useEffect } from "react";
import { Poppins } from "next/font/google";
import { Icon } from "@iconify/react";
import { Search } from "lucide-react";
import Navbar from "./components/Navbar";
import dynamic from "next/dynamic";
import BlogsCarousel from "./components/BlogsCarousel";
import FaqSection from "./components/FaqSection";
import ContactSection from "@/app/components/ContactSection";
// Server Actions imports
import { getAllPublishedBlogs } from "@/lib/actions/blogActions"; // Blog data ke liye
import { getDocuments } from "@/lib/actions/genericActions"; // FAQ aur Testimonial data ke liye

// Dynamic imports
const PartnersCarousel = dynamic(
  () => import("./components/PartnersCarousel"),
  { ssr: false }
);

const CompletedOrders = dynamic(() => import("./components/CompletedOrders"), {
  ssr: false,
});

const HotPicks = dynamic(() => import("./components/HotPicks"), {
  ssr: false,
});

const TestimonialScroller = dynamic(
  () => import("./components/TestimonialScroller"),
  {
    ssr: false,
  }
);

const handleContactClick = () => {
  contactRef.current?.scrollIntoView({ behavior: "smooth" });
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

// ✅ HELPER FUNCTION TO GET YOUTUBE THUMBNAIL (Agar videoUrl ho to thumbnail banaye)
function getYouTubeThumbnail(url) {
  if (!url || !url.includes("youtube.com/embed/")) {
    return null; // Return null agar valid YouTube embed URL nahi hai
  }
  const videoId = url.split("/embed/")[1].split("?")[0];
  return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
}

export default function Home() {
  const scrollRef = useRef(null); // Ab TestimonialScroller mein move ho gaya hai
  const [videoUrl, setVideoUrl] = useState(null); // TestimonialScroller mein move ho gaya hai
  const [isPlaying, setIsPlaying] = useState(false); // TestimonialScroller mein move ho gaya hai
  const [activePath, setActivePath] = useState("shopper");
  const [view, setView] = useState("hero");
  const [tripType, setTripType] = useState("one-way");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [pageBlogs, setPageBlogs] = useState([]);
  const [blogsLoading, setBlogsLoading] = useState(true);

  const [pageFaqs, setPageFaqs] = useState({ shopper: [], traveller: [] });
  const [faqsLoading, setFaqsLoading] = useState(true);

  const [pageTestimonials, setPageTestimonials] = useState([]);
  const [testimonialsLoading, setTestimonialsLoading] = useState(true);

  const heroVideoUrl = "https://www.youtube.com/embed/Ol62HvEtP5w";
  const videoId = heroVideoUrl.split("/embed/")[1];
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;

  const howItWorksRef = useRef(null);
  const safetyRef = useRef(null);

  const contactRef = useRef(null);
  const router = useRouter();

  // ✅ Input field aur API loading ke liye state
  const [productUrl, setProductUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // ✅ API call karne aur navigate karne ke liye function
  const handleCreateOrder = async () => {
    if (!productUrl) {
      alert("Please enter a product URL.");
      return;
    }

    setIsLoading(true);

    try {
      // API URL banayein
      const apiUrl = `https://staging.spa-cr.com/api/v2/order/scrap-data?url=${encodeURIComponent(
        productUrl
      )}`;

      const response = await fetch(apiUrl, {
        headers: {
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySUQiOiIwZmI3ZWFlMC1jMGIyLTQxMmEtOWYyZi1mMDM2YWYzOTIxODgiLCJpYXQiOjE3NjEwNDYwNjUsImV4cCI6MTc2MTEzMjQ2NX0.-EaxZtRuAAmhL67G2fEN26jV5Vmx58W9OQfVVhlZl5A",
          "User-Agent":
            "Spacr/5.3.2 (com.spacr.app.ios; build:2; iOS 18.6.2) Alamofire/5.4.4",
        },
      });

      if (!response.ok) {
        throw new Error("Failed to fetch product data.");
      }

      const result = await response.json();
      const productData = result.data;

      // ✅ Data ko URL query parameters mein encode karein
      const queryParams = new URLSearchParams({
        title: productData.title,
        price: productData.price,
        description: productData.description.join("\n"), // Array ko string banayein
        imageUrl: productData.images[0], // Pehli image le lein
        productLink: productUrl,
      });

      // ✅ User ko data ke saath create-order page par bhej dein
      router.push(`/create-order?${queryParams.toString()}`);
    } catch (error) {
      console.error(error);
      alert(
        "Could not fetch product details. Please check the URL and try again."
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true; // Cleanup flag

    // Define ONE async function to fetch all data
    const fetchAllData = async () => {
      // 1. Fetch Blogs
      try {
        const blogsResult = await getAllPublishedBlogs();
        if (isMounted && blogsResult.success) {
          setPageBlogs(blogsResult.data);
        }
      } catch (error) {
        console.error("Failed to fetch blogs in Home component:", error);
      } finally {
        if (isMounted) setBlogsLoading(false);
      }

      // 2. Fetch FAQs
      try {
        const faqsResult = await getDocuments("Faq");
        if (isMounted && faqsResult.success) {
          const groupedFaqs = faqsResult.data.reduce(
            (acc, faq) => {
              const type = faq.type;
              if (!acc[type]) acc[type] = [];
              acc[type].push(faq);
              return acc;
            },
            { shopper: [], traveller: [] }
          );
          setPageFaqs(groupedFaqs);
        }
      } catch (error) {
        console.error("Failed to fetch FAQs in Home component:", error);
      } finally {
        if (isMounted) setFaqsLoading(false);
      }

      // 3. Fetch Testimonials
      try {
        const testimonialsResult = await getDocuments("Testimonial");
        if (isMounted && testimonialsResult.success) {
          const formattedTestimonials = testimonialsResult.data.map((item) => {
            const imgUrl =
              item.image ||
              getYouTubeThumbnail(item.videoUrl) ||
              "/placeholder.png";
            return {
              _id: item._id,
              img: imgUrl,
              video: item.videoUrl,
              name: item.name,
              company: item.details,
              profileImage: item.profileImage,
            };
          });
          setPageTestimonials(formattedTestimonials);
        }
      } catch (error) {
        console.error("Failed to fetch testimonials:", error);
      } finally {
        if (isMounted) setTestimonialsLoading(false);
      }
    };

    // Call the single function
    fetchAllData();

    // Cleanup function remains the same
    return () => {
      isMounted = false;
    };
  }, []);
  const scrollToHowItWorks = () => {
    howItWorksRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToSafety = () => {
    safetyRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const handleViewChangeAndScroll = (newView) => {
    setView(newView);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const safetyFeatures = [
    {
      icon: <UserCheck className="w-8 h-8 text-[#FCD830]" />,
      title: "Verification",
      desc: "Every member and listing is verified to keep the community safe and authentic.",
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-[#FCD830]" />,
      title: "Insurance",
      desc: "We offer protection options to ensure your orders and bookings are covered.",
    },
    {
      icon: <Ban className="w-8 h-8 text-[#FCD830]" />,
      title: "Banned Items",
      desc: "Strict rules prevent unsafe or prohibited products and services from being listed.",
    },
    {
      icon: <Scale className="w-8 h-8 text-[#FCD830]" />,
      title: "Dispute Handling",
      desc: "A fair and transparent process to resolve issues quickly and protect both parties.",
    },
  ];

  return (
    <>
      <Navbar /> {/* Navbar moved here */}
      {/* ================= HERO SECTION ================= */}
      <section
        className={`relative overflow-hidden min-h-screen flex flex-col lg:flex-row items-center justify-between px-5 sm:px-10 lg:px-20 pt-28 pb-20 ${
          view === "hero" ? "mt-5 sm:mt-15" : ""
        }`}
      >
        {/* ✅ HERO VIEW BACKGROUND (ALAG DIV MEIN) */}
        {view === "hero" && (
          <div className="absolute inset-0 -z-10">
            {/* For Mobile, add margin top, for larger screens no margin */}
            <Image
              src="/hero-bg.png"
              alt="Background design"
              fill
              className="object-contain sm:object-cover sm:mt-10 lg:mt-0"
              priority
            />
          </div>
        )}

        {/* ✅ SHOPPER & TRAVELLER BACKGROUND (EK SAATH ALAG DIV MEIN) */}
        {(view === "shopper" || view === "traveller") && (
          <div className="absolute inset-0 -z-10">
            {/* For Mobile, set different background sizes */}
            {view === "shopper" && (
              <Image
                src="/shopper-background.png"
                alt="Shopping background"
                fill
                className="object-cover sm:w-full sm:h-64 md:h-96 lg:h-auto" // Mobile specific width and height
              />
            )}
            {view === "traveller" && (
              <Image
                src="/travel-bg.png"
                alt="Travel background"
                fill
                className="object-cover sm:w-full sm:h-64 md:h-96 lg:h-auto" // Mobile specific width and height
              />
            )}
          </div>
        )}

        {/* ✅ HERO VIEW content (RESPONSIVE) */}
        {view === "hero" && (
          <>
            {/* LEFT CONTENT */}
            <div className="relative z-10 flex flex-col items-center lg:items-start max-w-xl text-center lg:text-left lg:ml-22">
              <h1 className="text-[#36478F] text-4xl sm:text-5xl font-extrabold leading-tight">
                Welcome to spacr.
              </h1>
              <p className="mt-5 text-gray-700 text-base sm:text-lg leading-relaxed max-w-md">
                Join the smartest shopping and travelling community, built to
                help you find better deals, unlock new journeys, and connect
                with people who think just like you.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto justify-center lg:justify-start">
                <button
                  onClick={() => setView("shopper")}
                  className="border-2 border-[#36478F] text-[#36478F] font-semibold px-6 py-2.5 rounded-full hover:bg-[#36478F]/10 transition"
                >
                  Start Shopping
                </button>
                <button
                  onClick={() => setView("traveller")}
                  className="bg-[#FCD830] text-black font-semibold px-6 py-2.5 rounded-full shadow hover:brightness-95 transition"
                >
                  Start Earning
                </button>
              </div>
            </div>

            {/* RIGHT VIDEO CARD */}
            <div className="relative z-10 mt-16 lg:mt-0 flex justify-center items-center w-full lg:w-1/2">
              <div className="relative bg-[#4C5FD7]/90 rounded-2xl border-[6px] border-[#36478F] shadow-xl w-full max-w-xl aspect-video flex items-center justify-center overflow-hidden z-10">
                {!isPlaying ? (
                  <>
                    <Image
                      src={thumbnailUrl}
                      alt="Video thumbnail"
                      fill
                      className="object-cover"
                      priority
                    />
                    <div className="absolute inset-0 bg-black/20" />
                    <button
                      onClick={() => setIsPlaying(true)}
                      className="flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 bg-white text-[#36478F] rounded-full shadow-lg hover:scale-110 transition z-10"
                    >
                      <Play size={32} fill="#36478F" />
                    </button>
                  </>
                ) : (
                  <iframe
                    width="100%"
                    height="100%"
                    src={`${heroVideoUrl}?autoplay=1`} // <-- YEH LINE BHI UPDATE HUI HAI
                    title="YouTube video player"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
            </div>
          </>
        )}

        {/* ✅ SHOPPER VIEW content */}
        {view === "shopper" && (
          <div className="relative z-10 flex flex-col items-center justify-center text-center w-full space-y-6">
            <h2 className="text-3xl sm:text-4xl font-bold text-black">
              Shop products from USA and save up to 40%
            </h2>

            <div className="flex flex-wrap justify-center gap-3">
              <span className="bg-blue-100 text-blue-600 text-sm px-4 py-1 rounded-full font-medium">
                Delivered by verified trusted travelers
              </span>
              <span className="bg-blue-100 text-blue-600 text-sm px-4 py-1 rounded-full font-medium">
                Receive your product in 1–2 weeks
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center bg-white/90 rounded-3xl shadow-lg border border-gray-300 mt-6 overflow-hidden w-full max-w-2xl">
              <div className="flex-1 px-6 py-4 text-left">
                <label className="text-xs font-semibold text-gray-500 block mb-1">
                  URL
                </label>
                <input
                  type="text"
                  placeholder="paste the url of the product"
                  className="w-full text-gray-800 placeholder-gray-400 bg-transparent focus:outline-none"
                  value={productUrl}
                  onChange={(e) => setProductUrl(e.target.value)}
                />
              </div>

              {/* The button will be placed in the same row */}
              <button
                onClick={handleCreateOrder}
                disabled={isLoading}
                className="bg-[#36478F] text-white font-semibold px-6 py-4 ... "
              >
                {isLoading ? "Fetching..." : "Create Order"}
              </button>
            </div>

            <button
              onClick={() => setView("hero")}
              className="mt-8 text-sm text-black hover:text-[#36478F] transition"
            >
              ← Back to Home
            </button>
          </div>
        )}

        {/* ✅ TRAVELLER VIEW content */}
        {view === "traveller" && (
          <div className="relative z-10 flex flex-col items-center justify-center text-center w-full min-h-screen px-4">
            {/* Text Content */}
            <div className="max-w-3xl">
              <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight">
                Earn $200+ USD every time you travel abroad
              </h2>
              <p className="mt-4 text-white/90 text-lg">
                Deliver products to international shoppers and cut your travel
                costs in half.
              </p>
            </div>

            {/* Trip Type Buttons (Functional) */}
            <div className="flex justify-center mt-8 space-x-2 bg-gray-900/30 p-1.5 rounded-full">
              <button
                onClick={() => setTripType("one-way")}
                className={`px-8 py-2.5 text-sm font-semibold rounded-full transition-colors duration-300 ${
                  tripType === "one-way"
                    ? "bg-[#36478F] text-white"
                    : "bg-transparent text-white/70 hover:bg-white/10"
                }`}
              >
                One way
              </button>
              <button
                onClick={() => setTripType("round-trip")}
                className={`px-8 py-2.5 text-sm font-semibold rounded-full transition-colors duration-300 ${
                  tripType === "round-trip"
                    ? "bg-[#36478F] text-white"
                    : "bg-transparent text-white/70 hover:bg-white/10"
                }`}
              >
                Round Trip
              </button>
            </div>

            {/* Search Bar (Updated UI) */}
            <div className="mt-8 bg-black/30 backdrop-blur-sm rounded-3xl shadow-lg w-full max-w-4xl p-4 flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0">
              {/* From Input (Remains the same) */}
              <div className="flex-1 w-full px-4 text-left">
                <label className="text-xs text-white/60">From</label>
                <input
                  type="text"
                  placeholder="Search source"
                  className="w-full bg-transparent text-white placeholder-white/70 text-lg focus:outline-none"
                />
              </div>

              <div className="w-px h-12 bg-white/20 hidden lg:block"></div>

              {/* Where Input (Remains the same) */}
              <div className="flex-1 w-full px-4 text-left">
                <label className="text-xs text-white/60">Where</label>
                <input
                  type="text"
                  placeholder="Search destination"
                  className="w-full bg-transparent text-white placeholder-white/70 text-lg focus:outline-none"
                />
              </div>

              {/* ====== CONDITIONAL DATE FIELDS START HERE ====== */}
              {/* This block checks the 'tripType' state */}
              {tripType === "one-way" ? (
                <>
                  {/* --- One Way Trip Date Field --- */}
                  <div className="w-px h-12 bg-white/20 hidden lg:block"></div>
                  <div className="flex-1 w-full px-4 text-left">
                    <label className="text-xs text-white/60">When</label>
                    <input
                      type="text"
                      placeholder="Add date"
                      className="w-full bg-transparent text-white placeholder-white/70 text-lg focus:outline-none"
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* --- Round Trip Date Fields --- */}
                  <div className="w-px h-12 bg-white/20 hidden lg:block"></div>
                  {/* Departure Date */}
                  <div className="flex-1 w-full px-4 text-left">
                    <label className="text-xs text-white/60">Departure</label>
                    <input
                      type="text"
                      placeholder="Add date"
                      className="w-full bg-transparent text-white placeholder-white/70 text-lg focus:outline-none"
                    />
                  </div>

                  <div className="w-px h-12 bg-white/20 hidden lg:block"></div>
                  {/* Return Date */}
                  <div className="flex-1 w-full px-4 text-left">
                    <label className="text-xs text-white/60">Return</label>
                    <input
                      type="text"
                      placeholder="Add date"
                      className="w-full bg-transparent text-white placeholder-white/70 text-lg focus:outline-none"
                    />
                  </div>
                </>
              )}
              {/* ====== CONDITIONAL DATE FIELDS END HERE ====== */}

              {/* Search Button (Remains the same) */}
              <button
                onClick={() => setIsModalOpen(true)} // Is line ko add karein
                className="bg-[#36478F] text-white rounded-2xl p-4 hover:bg-[#4F57C4] transition"
              >
                <Search className="w-6 h-6" />
              </button>
            </div>

            {/* Back Button */}
            <button
              onClick={() => setView("hero")}
              className="mt-12 text-sm text-white/80 hover:text-white transition"
            >
              ← Back to Home
            </button>
          </div>
        )}
      </section>{" "}
      {/* Closing the section tag properly */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          {" "}
          <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-md relative">
            <button
              onClick={() => setIsModalOpen(false)} // Modal ko close karega
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
            >
              <X size={24} />
            </button>
            <h2 className="text-2xl font-bold text-center text-gray-800">
              Verify your phone number
            </h2>
            <p className="mt-2 text-sm text-center text-gray-500">
              This allows users, travellers to quickly reach you. Your number
              wont be shared to community members until your order is confirmed
            </p>
            <div className="mt-8">
              <label className="text-xs font-semibold text-gray-500 mb-2 block">
                Phone Number
              </label>
              <div className="flex items-center border border-gray-300 rounded-lg p-3 focus-within:ring-2 focus-within:ring-blue-500">
                <span className="text-lg text-gray-800">+ 92</span>
                <div className="w-px h-6 bg-gray-300 mx-3"></div>
                <input
                  type="tel"
                  placeholder="304 2742931"
                  className="w-full text-lg bg-transparent text-gray-800 placeholder-gray-400 focus:outline-none"
                />
                <Image
                  src="https://flagcdn.com/pk.svg"
                  width={30} // Specify the width
                  height={30} // Specify the height
                  alt="Pakistan Flag"
                  className="rounded-full"
                />
              </div>
            </div>
            <p className="mt-2 text-xs text-gray-400">
              Ensure your number is in international format, including the
              country code. Eg for the US, it will be +1 43 239239283
            </p>
            <div className="flex items-center mt-6">
              <input
                type="checkbox"
                id="otp-agree"
                defaultChecked
                className="h-5 w-5 rounded border-gray-300 text-blue-700 focus:ring-blue-600"
              />
              <label htmlFor="otp-agree" className="ml-3 text-sm text-gray-600">
                I agree to receive sms with OTP (One time Passcode) from spacr
                at the provided phone number.
              </label>
            </div>
            <div className="flex items-center space-x-4 mt-8">
              <button className="flex-1 py-3 px-4 border border-gray-300 rounded-full text-gray-700 font-semibold hover:bg-gray-100 transition">
                Voice Call
              </button>
              <button
                onClick={() => setIsModalOpen(false)}
                className="flex-1 py-3 px-4 bg-[#36478F] text-white rounded-full font-semibold hover:bg-[#4F57C4] transition"
              >
                Send SMS
              </button>
            </div>
          </div>
        </div>
      )}
      {/* ================= HOT PICKS SECTION ================= */}
      <HotPicks />
      {/* ================= BRANDS SECTION ================= */}
      <PartnersCarousel />
      {/* ================= RECENTLY COMPLETE ORDERS SECTION ================= */}
      <CompletedOrders />
      {/* ================= HEAR FROM OUR CLIENTS ================= */}
      {testimonialsLoading ? (
        <section className="bg-[#36478F] py-20 text-center text-white">
          <p>Loading testimonials...</p>
        </section>
      ) : (
        pageTestimonials.length > 0 && (
          // ✅ 3. Sahi variable (pageTestimonials) component ko pass karein
          <TestimonialScroller testimonials={pageTestimonials} />
        )
      )}
      {/* ================= How Spacr Works ================= */}
      <Navbar onHowItWorksClick={scrollToHowItWorks} />
      <section
        ref={howItWorksRef}
        className="bg-white text-center py-16 px-6 sm:px-10 lg:px-20"
      >
        <div className="max-w-3xl mx-auto">
          <h2
            className={`${poppins.className} text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900`}
          >
            How spacr works?
          </h2>
          <p className="text-black mt-3 text-sm sm:text-base leading-relaxed font-semibold">
            From listing to delivery, spacr ensures every step of your shopping
            and travelling is seamless and trusted.
          </p>
        </div>
      </section>
      {/* ================= How Spacr Works ================= */}
      <section className="relative bg-white py-16 px-6 sm:px-10 lg:px-20">
        {/* ===== TOP BUTTONS ===== */}
        <div className="flex justify-center mb-12 space-x-6">
          <button
            onClick={() => setActivePath("shopper")}
            className={`font-medium pb-1 border-b-2 transition-all ${
              activePath === "shopper"
                ? "text-indigo-600 border-indigo-600"
                : "text-gray-400 border-transparent hover:text-indigo-600"
            }`}
          >
            Shopper
          </button>

          <button
            onClick={() => setActivePath("traveller")}
            className={`font-medium pb-1 border-b-2 transition-all ${
              activePath === "traveller"
                ? "text-indigo-600 border-indigo-600"
                : "text-gray-400 border-transparent hover:text-indigo-600"
            }`}
          >
            Traveller
          </button>
        </div>

        {/* ===== SHOPPER PATH CONTENT ===== */}
        {activePath === "shopper" && (
          <>
            {/* Step 1 */}
            <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto relative">
              <div className="text-left">
                <p className="text-indigo-600 font-semibold mb-2">Step 1</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Tell us about the item you are looking for
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  With spacr, you can get any item from around the world. To get
                  started, create an order for a product you want and include
                  details such as where a traveler can buy it and how much it
                  costs.
                </p>
              </div>
              <div className="relative flex justify-center">
                <div className="relative w-4/5 aspect-[4/3]">
                  <Image
                    src="/S-1.png"
                    alt="Shopper Path"
                    fill
                    className="object-cover bg-gray-200 rounded-lg shadow-lg z-10"
                  />
                </div>
              </div>
            </div>

            <div className="w-1 h-20 bg-gray-200 mx-auto my-12 rounded-full"></div>

            {/* Step 2 */}
            <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto relative">
              <div className="relative flex justify-center order-2 md:order-1">
                <div className="relative w-4/5 aspect-[4/3]">
                  <Image
                    src="/S-2.png"
                    alt="Order Published"
                    fill
                    className="object-cover bg-gray-200 rounded-lg shadow-lg z-10"
                  />
                </div>
              </div>
              <div className="text-left order-1 md:order-2">
                <p className="text-indigo-600 font-semibold mb-2">Step 2</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Wait for travelers to make delivery offers
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Once you publish your order, we’ll share it with our traveler
                  community. Then, travelers heading to your city will bid to
                  deliver it by making an offer.
                </p>
              </div>
            </div>

            <div className="w-1 h-20 bg-gray-200 mx-auto my-12 rounded-full"></div>

            {/* Step 3 */}
            <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto relative">
              <div className="text-left">
                <p className="text-indigo-600 font-semibold mb-2">Step 3</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Agree on the delivery reward and confirm
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Review the traveler’s offer, agree on a fair delivery fee, and
                  confirm the order. Spacr will securely hold your payment until
                  delivery is completed.
                </p>
              </div>
              <div className="relative flex justify-center">
                <div className="relative w-4/5 aspect-[4/3]">
                  <Image
                    src="/S-3.png"
                    alt="Confirm Order"
                    fill
                    className="object-cover bg-gray-200 rounded-lg shadow-lg z-10"
                  />
                </div>
              </div>
            </div>

            <div className="w-1 h-20 bg-gray-200 mx-auto my-12 rounded-full"></div>

            {/* Step 4 */}
            <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto relative">
              <div className="relative flex justify-center order-2 md:order-1">
                <div className="relative w-4/5 aspect-[4/3]">
                  <Image
                    src="/S-3.png"
                    alt="Meet Traveler"
                    fill
                    className="object-cover bg-gray-200 rounded-lg shadow-lg z-10"
                  />
                </div>
              </div>
              <div className="text-left order-1 md:order-2">
                <p className="text-indigo-600 font-semibold mb-2">Step 4</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Meet your traveler and receive your item
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Coordinate with your traveler to meet at a safe public
                  location, receive your item, and confirm delivery in the app.
                  Your traveler will be paid instantly.
                </p>
              </div>
            </div>
          </>
        )}

        {/* ===== TRAVELLER PATH CONTENT ===== */}
        {activePath === "traveller" && (
          <>
            {/* Step 1 */}
            <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto relative">
              <div className="text-left">
                <p className="text-indigo-600 font-semibold mb-2">Step 1</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Browse orders and choose items to deliver
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Explore orders posted by shoppers and select items that match
                  your travel route. You’ll see how much you can earn for each
                  delivery.
                </p>
              </div>
              <div className="relative flex justify-center">
                <div className="relative w-4/5 aspect-[4/3]">
                  <Image
                    src="/T-1.png"
                    alt="Browse Orders"
                    fill
                    className="object-cover bg-gray-200 rounded-lg shadow-lg z-10"
                  />
                </div>
              </div>
            </div>

            <div className="w-1 h-20 bg-gray-200 mx-auto my-12 rounded-full"></div>

            {/* Step 2 */}
            <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto relative">
              <div className="relative flex justify-center order-2 md:order-1">
                <div className="relative w-4/5 aspect-[4/3]">
                  <Image
                    src="/T-2.png"
                    alt="Make Offer"
                    fill
                    className="object-cover bg-gray-200 rounded-lg shadow-lg z-10"
                  />
                </div>
              </div>
              <div className="text-left order-1 md:order-2">
                <p className="text-indigo-600 font-semibold mb-2">Step 2</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Make your delivery offer
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Submit an offer including your travel date and desired
                  delivery reward. Once the shopper accepts it, you’ll receive
                  confirmation.
                </p>
              </div>
            </div>

            <div className="w-1 h-20 bg-gray-200 mx-auto my-12 rounded-full"></div>

            {/* Step 3 */}
            <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto relative">
              <div className="text-left">
                <p className="text-indigo-600 font-semibold mb-2">Step 3</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Pick up the item safely
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Collect the item from the designated seller or store while
                  travelling. You’ll be guided by the app with full pickup
                  details.
                </p>
              </div>
              <div className="relative flex justify-center">
                <div className="relative w-4/5 aspect-[4/3]">
                  <Image
                    src="/T-3.png"
                    alt="Pickup Item"
                    fill
                    className="object-cover bg-gray-200 rounded-lg shadow-lg z-10"
                  />
                </div>
              </div>
            </div>

            <div className="w-1 h-20 bg-gray-200 mx-auto my-12 rounded-full"></div>

            {/* Step 4 */}
            <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl mx-auto relative">
              <div className="relative flex justify-center order-2 md:order-1">
                <div className="relative w-4/5 aspect-[4/3]">
                  <Image
                    src="/T-4.png"
                    alt="Deliver Item"
                    fill
                    className="object-cover bg-gray-200 rounded-lg shadow-lg z-10"
                  />
                </div>
              </div>
              <div className="text-left order-1 md:order-2">
                <p className="text-indigo-600 font-semibold mb-2">Step 4</p>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4">
                  Deliver to shopper and get paid instantly
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  Meet the shopper safely at the arranged spot, deliver the
                  item, and receive instant payment through Spacr after delivery
                  confirmation.
                </p>
              </div>
            </div>
          </>
        )}
      </section>
      {/* ================= TRUST & SAFETY SECTION ================= */}
      <Navbar
        onHowItWorksClick={scrollToHowItWorks}
        onSafetyClick={scrollToSafety}
      />
      <section
        ref={safetyRef}
        className="relative bg-[#36478F] text-white py-20 px-6 sm:px-10 lg:px-20 overflow-hidden"
      >
        {/* Decorative Circles */}
        <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] border-[6px] border-[#5EA6FF]/40 rounded-full blur-[1px]" />
        <div className="absolute bottom-[-150px] right-[-150px] w-[380px] h-[380px] border-[6px] border-[#5EA6FF]/40 rounded-full blur-[1px]" />

        {/* Heading */}
        <div className="relative z-10 text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-poppins">
            Trust & Safety
          </h2>
          <p className="text-[#D0D3FF] mt-3 text-base sm:text-lg max-w-2xl mx-auto font-poppins">
            Here’s how we ensure a safe experience for everyone
          </p>
        </div>

        {/* Cards */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {safetyFeatures.map((f, i) => (
            <div
              key={i}
              className="bg-[#9DAAF7]/40 backdrop-blur-sm p-8 text-center flex flex-col items-center justify-center 
        shadow-[0_4px_20px_rgba(0,0,0,0.1)] hover:bg-[#ADB8FA]/60 transition duration-300 
        rounded-tl-[32px] rounded-br-[32px] rounded-tr-none rounded-bl-none"
            >
              <div className="bg-white/15 w-16 h-16 rounded-full flex items-center justify-center mb-5">
                {f.icon}
              </div>
              <h3 className="text-lg font-semibold mb-3 font-poppins">
                {f.title}
              </h3>
              <p className="text-[#E6E8FF] text-sm leading-relaxed font-poppins">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
      {/* ================= FAQ SECTION (UPDATED) ================= */}
      <FaqSection allFaqs={pageFaqs} />
      {/* Blog Section */}
      {blogsLoading ? (
        <section className="bg-gray-50 py-16 text-center">
          <p className="text-gray-600">Loading blogs...</p>
        </section>
      ) : (
        pageBlogs.length > 0 && (
          <section className="bg-gray-50 py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">
                From Our Blog
              </h2>
              <p className="text-center text-gray-600 mb-10 max-w-2xl mx-auto">
                Latest insights, stories, and updates from the spacr team.
              </p>
              {/* ✅ BlogsCarousel ko pageBlogs data pass karein */}
              <BlogsCarousel blogs={pageBlogs} />
            </div>
          </section>
        )
      )}
      <section className="bg-white py-20 px-6 sm:px-10 lg:px-20">
        <div className="max-w-6xl mx-auto text-center">
          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-12">
            Download Our App
          </h2>

          {/* Cards Container */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-10 py-10">
            {/* App Store Card */}
            <div className="w-full max-w-sm sm:w-[450px] h-[160px] border border-gray-500 rounded-2xl p-6 sm:p-8 flex items-center justify-between hover:shadow-lg transition duration-300">
              <div className="flex items-center gap-4">
                <Icon
                  icon="material-symbols:qr-code-2-rounded"
                  className="border border-gray-600 rounded-2xl text-gray-700 w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0"
                />
                <div className="text-left">
                  <p className="font-semibold text-lg text-gray-900">
                    App Store
                  </p>
                  <p className="text-gray-500 text-sm sm:text-base">
                    scan to download
                  </p>
                </div>
              </div>
              <ArrowRight className="w-6 h-6 text-gray-500 flex-shrink-0" />
            </div>

            {/* Play Store Card */}
            <div className="w-full max-w-sm sm:w-[450px] h-[160px] border border-gray-500 rounded-2xl p-6 sm:p-8 flex items-center justify-between hover:shadow-lg transition duration-300">
              <div className="flex items-center gap-4">
                <Icon
                  icon="material-symbols:qr-code-2-rounded"
                  className="border border-gray-600 rounded-2xl text-gray-700 w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0"
                />
                <div className="text-left">
                  <p className="font-semibold text-lg text-gray-900">
                    Play Store
                  </p>
                  <p className="text-gray-500 text-sm sm:text-base">
                    scan to download
                  </p>
                </div>
              </div>
              <ArrowRight className="w-6 h-6 text-gray-500 flex-shrink-0" />
            </div>
          </div>
        </div>
      </section>
      {/* ================= Join Our Community Section ================= */}
      <section
        className="relative bg-cover bg-center bg-no-repeat py-24 sm:py-32 text-center text-white"
        style={{ backgroundImage: "url('/community.png')" }}
      >
        {/* ... */}
        <div className="relative z-10 flex flex-col items-center justify-center px-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold mb-8">
            Join our Online Community
          </h2>

          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center">
            <button
              onClick={() => handleViewChangeAndScroll("shopper")} // <-- UPDATE THIS LINE
              className="bg-[#FCD830] text-black font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full shadow hover:brightness-95 transition text-base sm:text-lg"
            >
              Shop Overseas Products
            </button>

            <button
              onClick={() => handleViewChangeAndScroll("traveller")} // <-- AND UPDATE THIS LINE
              className="bg-[#36478F] text-white font-semibold px-6 sm:px-8 py-3 sm:py-3.5 rounded-full shadow hover:bg-[#2b3873] transition text-base sm:text-lg"
            >
              Make Money Travelling
            </button>
          </div>
        </div>
      </section>
      {/* ================= QR Code Section ================= */}
      <div ref={contactRef}>
        <ContactSection />
      </div>
      {/* ================= VIDEO MODAL ================= */}
      {videoUrl && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl aspect-video bg-black rounded-xl overflow-hidden">
            <iframe
              src={`${videoUrl}?autoplay=1`}
              title="Client Video"
              allow="autoplay; encrypted-media"
              allowFullScreen
              className="w-full h-full rounded-xl"
            />
            <button
              onClick={() => setVideoUrl(null)}
              className="absolute top-3 right-3 bg-white text-[#36478F] rounded-full p-2 hover:bg-gray-200 transition"
            >
              <X size={22} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
