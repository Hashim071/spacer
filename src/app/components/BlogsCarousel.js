// src/app/components/BlogsCarousel.js

"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link"; // ✅ Link ko yahan import karein

// Swiper components aur styles import karein
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

export default function BlogsCarousel({ blogs }) {
  if (!blogs || blogs.length === 0) {
    return null; // Agar blogs na hon to kuch bhi render na karein
  }

  return (
    <div className="w-full">
      <Swiper
        modules={[Autoplay, Pagination]}
        spaceBetween={30}
        loop={blogs.length > 3}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
          dynamicBullets: true,
        }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="mySwiper pb-12"
      >
        {blogs.map((blog) => (
          <SwiperSlide key={blog._id} className="h-auto">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden h-full flex flex-col group">
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={
                    blog.image ||
                    "https://placehold.co/600x400/E2E8F0/A0AEC0?text=Blog+Post"
                  }
                  alt={blog.title}
                  fill
                  style={{ objectFit: "cover" }}
                  className="transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-gray-700 text-sm flex-grow">
                  {blog.description.substring(0, 50)}...
                </p>

                <Link
                  href={`/blog/${blog._id}`}
                  className="text-[#36478F] font-semibold mt-auto self-start pt-4"
                >
                  Read More →
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}