// // src/components/PartnersCarousel.js

// "use client";

// import Image from "next/image";
// import Link from "next/link"; // ✅ Link ko import karein
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";
// import "swiper/css";

// import { useState, useEffect } from "react";

// export default function PartnersCarousel() {
//   const [icons, setIcons] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchIcons = async () => {
//       try {
//         const response = await fetch(
//           "https://api-v2.spa-cr.com/api/v2/order/get-scraping-icons?page=1&limit=10",
//           {
//             headers: {
//               'Authorization': 'Bearer 12348731896329527347359023',
//               // ⚠️ Yahan apna sahi Admin Secret daalein
//               'Admin-Secret': 'YOUR_ACTUAL_ADMIN_SECRET_HERE' 
//             },
//           }
//         );

//         if (!response.ok) {
//           throw new Error("API se data fetch nahi ho saka.");
//         }

//         const result = await response.json();
//         setIcons(result.data || []);

//       } catch (err) {
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchIcons();
//   }, []);

//   if (loading) {
//     return <div className="text-center py-20">Loading Partners...</div>;
//   }

//   if (error) {
//     return <div className="text-center py-20 text-red-600">Error: {error}</div>;
//   }

//   return (
//     <section className="bg-[#E8E9FF] py-10">
//       <div className="max-w-7xl mx-auto px-8">
//         <h2 className="text-center text-3xl font-bold mb-8 text-[#36478F]">
//           Our Partners
//         </h2>
//         <Swiper
//           modules={[Autoplay]}
//           spaceBetween={40}
//           loop={icons.length > 5}
//           autoplay={{
//             delay: 2500,
//             disableOnInteraction: false,
//           }}
//           breakpoints={{
//             320: { slidesPerView: 2, spaceBetween: 20 },
//             640: { slidesPerView: 3, spaceBetween: 20 },
//             768: { slidesPerView: 4, spaceBetween: 30 },
//             1024: { slidesPerView: 5, spaceBetween: 40 },
//           }}
//           className="mySwiper"
//         >
//           {(icons || []).map((icon) => (
//             <SwiperSlide
//               key={icon.Id} // ✅ Sahi 'key' istemaal karein (Capital 'I')
//               className="flex justify-center items-center"
//             >
//               {/* ✅ Image ko Link se wrap karein taake woh clickable ho */}
//               <Link href={icon.url} target="_blank" rel="noopener noreferrer">
//                 <Image
//                   src={icon.imagepath} // ✅ Sahi 'src' istemaal karein
//                   alt={icon.title}     // ✅ Sahi 'alt' istemaal karein
//                   width={150}
//                   height={80}
//                   className="object-contain h-16 w-auto w-auto hover:scale-110 transition-transform"
//                 />
//               </Link>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>
//     </section>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import { fetchPartnerIcons } from "@/lib/api"; // ✅ central API helper import

export default function PartnersCarousel() {
  const [icons, setIcons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchPartnerIcons(10)
      .then(setIcons)
      .catch((err) => {
        console.error("Failed to fetch partner icons:", err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return <div className="text-center py-20">Loading Partners...</div>;

  if (error)
    return <div className="text-center py-20 text-red-600">Error: {error}</div>;

  return (
    <section className="bg-[#E8E9FF] py-10">
      <div className="max-w-7xl mx-auto px-8">
        <h2 className="text-center text-3xl font-bold mb-8 text-[#36478F]">
          Our Partners
        </h2>

        <Swiper
          modules={[Autoplay]}
          spaceBetween={40}
          loop={icons.length > 5}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 20 },
            640: { slidesPerView: 3, spaceBetween: 20 },
            768: { slidesPerView: 4, spaceBetween: 30 },
            1024: { slidesPerView: 5, spaceBetween: 40 },
          }}
          className="mySwiper"
        >
          {icons.map((icon) => (
            <SwiperSlide
              key={icon.Id}
              className="flex justify-center items-center"
            >
              <Link
                href={icon.url || "#"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src={icon.imagepath || "/placeholder-image.png"}
                  alt={icon.title || "Partner Logo"}
                  width={150}
                  height={80}
                  className="object-contain h-16 w-auto hover:scale-110 transition-transform"
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
