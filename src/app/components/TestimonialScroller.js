// src/app/components/TestimonialScroller.js (FULLY UPDATED)

"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Play, ChevronLeft, ChevronRight, X } from "lucide-react";

export default function TestimonialScroller({ testimonials }) {
  const scrollRef = useRef(null);
  const [videoUrl, setVideoUrl] = useState(null);

  const handleScroll = (direction) => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.8;
      scrollRef.current.scrollTo({
        left:
          direction === "left"
            ? scrollLeft - scrollAmount
            : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <>
      <section className="bg-[#36478F] py-20 px-6 sm:px-10 lg:px-20 text-white relative font-poppins">
        <div className="absolute top-0 right-6 flex gap-3 sm:gap-2 mt-3 z-20">
          <button
            onClick={() => handleScroll("left")}
            className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-white rounded-full hover:opacity-90 transition"
          >
            <ChevronLeft className="text-[#36478F] w-6 h-6" />
          </button>
          <button
            onClick={() => handleScroll("right")}
            className="w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center bg-[#6466DC] rounded-full hover:opacity-90 transition"
          >
            <ChevronRight className="text-white w-6 h-6" />
          </button>
        </div>
        <div className="relative mb-10 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold">
            Hear from our Clients
          </h2>
          <p className="text-[#D0D3FF] mt-2 text-base sm:text-lg">
            What our customers say about Us
          </p>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-10 overflow-x-auto scroll-smooth scrollbar-hide px-2 sm:px-0"
        >
          {testimonials.map((t, i) => (
            <div
              key={t._id || i}
              className="flex flex-col items-center flex-shrink-0 w-[260px] sm:w-[300px] md:w-[320px] lg:w-[340px]"
            >
              <div className="bg-[#4456A5] rounded-2xl overflow-hidden shadow-lg transition-transform duration-300 hover:scale-[1.03] w-full">
                <div className="relative w-full h-[380px] sm:h-[400px] md:h-[420px]">
                  <Image
                    src={t.img || "/placeholder.png"}
                    alt={t.name}
                    fill
                    className="object-cover brightness-90"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/placeholder.png";
                    }}
                  />
                  {/* Play button sirf tab dikhayein jab video URL ho */}
                  {t.video && (
                    <button
                      onClick={() => setVideoUrl(t.video)}
                      className="absolute inset-0 flex items-center justify-center"
                    >
                      <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-[#36478F]/90 rounded-full hover:scale-105 transition">
                        <Play size={32} fill="white" className="text-white" />
                      </div>
                    </button>
                  )}
                </div>
              </div>

              <div className="bg-[#4F66CC] text-white mt-4 py-4 px-5 rounded-xl w-full flex items-center gap-3 shadow-md">
                <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white shrink-0">
                  {/* ✅ YAHAN UPDATE HUA HAI */}
                  <Image
                    src={t.profileImage || "/default-profile.png"} // Dynamic profile image istemal karein
                    alt={t.name}
                    width={44}
                    height={44}
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="font-semibold text-sm">{t.name}</p>
                  <p className="text-xs opacity-80">{t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Video Modal */}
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
