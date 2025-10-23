// // src/components/CompletedOrders.js

// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";
// import { Plane } from "lucide-react";

// // ✅ Swiper.js components aur styles import karein
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Autoplay } from "swiper/modules";
// import "swiper/css";

// export default function CompletedOrders() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchCompletedOrders = async () => {
//       try {
//         // ✅ API se 10 orders fetch karein taake carousel mein data ho
//         const response = await fetch(
//           "https://api-v2.spa-cr.com/api/v2/admin/all-orders?page=1&limit=10&createdBy=user&sort=desc&sortBy=CreatedAt",
//           {
//             headers: {
//               Authorization: "Bearer 12348731896329527347359023",
//             },
//           }
//         );

//         if (!response.ok) {
//           throw new Error(
//             `API se orders fetch nahi ho sake. Status: ${response.status}`
//           );
//         }

//         const result = await response.json();
//         setOrders(result.data || []);
//       } catch (err) {
//         console.error("Failed to fetch completed orders:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchCompletedOrders();
//   }, []);

//   if (loading) {
//     return <div className="text-center py-20">Loading Completed Orders...</div>;
//   }

//   if (error) {
//     return <div className="text-center py-20 text-red-600">Error: {error}</div>;
//   }

//   return (
//     <section className="bg-white py-20 px-6 sm:px-10 lg:px-20 flex flex-col items-center font-poppins overflow-hidden">
//       <div className="text-center max-w-2xl mx-auto mb-12">
//         <h2 className="text-3xl sm:text-4xl font-extrabold text-black">
//           Recently Completed Orders
//         </h2>
//         <p className="text-gray-600 mt-3 text-base sm:text-lg">
//           A quick look at our most recent orders, completed and delivered
//           successfully.
//         </p>
//       </div>

//       {/* ✅ Grid layout ko Swiper Carousel se tabdeel kar diya hai */}
//       <div className="max-w-6xl w-full mx-auto">
//         <Swiper
//           modules={[Autoplay]}
//           spaceBetween={30}
//           loop={orders.length > 3} // Loop tabhi karega jab 3 se zyada items hon
//           autoplay={{
//             delay: 1000, // Har 1 second baad slide move hogi
//             disableOnInteraction: false,
//           }}
//           // ✅ Responsive breakpoints taake har screen par sahi dikhe
//           breakpoints={{
//             320: { slidesPerView: 1, spaceBetween: 20 },
//             768: { slidesPerView: 2, spaceBetween: 30 },
//             1024: { slidesPerView: 3, spaceBetween: 30 },
//           }}
//           className="mySwiper"
//         >
//           {orders.map((order) => (
//             <SwiperSlide key={order.Id} className="pb-4">
//               {/* Card ka design waisa hi rakha gaya hai */}
//               <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 flex flex-col w-[280px] sm:w-[300px] lg:w-[320px] mx-auto">
//                 // ✅ Naya Code
//                 {/* Parent div mein 'relative' class add karein */}
//                 <div className="bg-[#DADCF8] flex justify-center items-center h-[260px] sm:h-[280px] lg:h-[300px] overflow-hidden relative">
//                   <Image
//                     src={order.medias[0]?.url || "/placeholder-image.png"}
//                     alt={order.ProductName}
//                     fill={true} // 'fill' prop add karein
//                     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" // Optional lekin performance ke liye behtar hai
//                     className="object-cover" // w-full aur h-full ki zaroorat nahi
//                     onError={(e) => {
//                       e.target.onerror = null;
//                       e.target.src = "/placeholder-image.png";
//                     }}
//                   />
//                 </div>
//                 <div className="p-6 flex flex-col items-center justify-center">
//                   <div className="flex items-center justify-center gap-6 mb-6">
//                     <div className="flex flex-col items-center">
//                       // ✅ Naya Code
//                       <Image
//                         src={
//                           order.traveler?.ProfilePictureURL?.replace(
//                             ".comprofileMedia",
//                             ".com/profileMedia"
//                           ) || "/profile.png"
//                         }
//                         alt="Traveler"
//                         width="70"
//                         height="70"
//                         className="rounded-full border-2 border-[#6466DC] shadow-md object-cover h-[70px]"
//                       />
//                       <button className="bg-[#6466DC] text-white text-xs mt-2 px-3 py-1 rounded-full">
//                         Earned ${order.DeliveryReward}
//                       </button>
//                       <p className="text-gray-600 text-sm mt-1 truncate w-24 text-center">
//                         {order.From_City?.countryName || "Origin"}
//                       </p>
//                     </div>
//                     <Plane className="text-[#6466DC] w-7 h-7" />
//                     <div className="flex flex-col items-center">
//                       // ✅ Naya Code
//                       <Image
//                         src={
//                           order.User.ProfilePictureURL?.replace(
//                             ".comprofileMedia",
//                             ".com/profileMedia"
//                           ) || "/profile2.png"
//                         }
//                         alt={order.User.FullName}
//                         width="70"
//                         height="70"
//                         className="rounded-full border-2 border-[#6466DC] shadow-md object-cover h-[70px]"
//                       />
//                       <button className="bg-[#6466DC] text-white text-xs mt-2 px-3 py-1 rounded-full">
//                         Paid ${order.Price}
//                       </button>
//                       <p className="text-gray-600 text-sm mt-1 truncate w-24 text-center">
//                         {order.To_City.name}, {order.To_City.countryName}
//                       </p>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </SwiperSlide>
//           ))}
//         </Swiper>
//       </div>

//       <button className="mt-12 border border-[#6466DC] text-[#6466DC] px-8 py-3 rounded-full font-medium hover:bg-[#6466DC] hover:text-white transition-all duration-300">
//         Loved by travelers and shoppers worldwide
//       </button>
//     </section>
//   );
// }


"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Plane } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import { fetchCompletedOrders } from "@/lib/api";

export default function CompletedOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCompletedOrders(10)
      .then(setOrders)
      .catch((err) => {
        console.error("Failed to fetch completed orders:", err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading)
    return <div className="text-center py-20">Loading Completed Orders...</div>;

  if (error)
    return <div className="text-center py-20 text-red-600">Error: {error}</div>;

  return (
    <section className="bg-white py-20 px-6 sm:px-10 lg:px-20 flex flex-col items-center font-poppins overflow-hidden">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-black">
          Recently Completed Orders
        </h2>
        <p className="text-gray-600 mt-3 text-base sm:text-lg">
          A quick look at our most recent orders, completed and delivered
          successfully.
        </p>
      </div>

      <div className="max-w-6xl w-full mx-auto">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          loop={orders.length > 3}
          autoplay={{
            delay: 1500,
            disableOnInteraction: false,
          }}
          breakpoints={{
            320: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
          }}
          className="mySwiper"
        >
          {orders.map((order) => (
            <SwiperSlide key={order.Id} className="pb-4">
              <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 flex flex-col w-[280px] sm:w-[300px] lg:w-[320px] mx-auto">
                {/* ✅ Product Image */}
                <div className="relative bg-[#DADCF8] flex justify-center items-center h-[260px] sm:h-[280px] lg:h-[300px] overflow-hidden">
                  <Image
                    src={order.medias[0]?.url || "/placeholder-image.png"}
                    alt={order.ProductName || "Product"}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover"
                    onError={(e) => {
                      e.currentTarget.src = "/placeholder-image.png";
                    }}
                  />
                </div>

                {/* ✅ Traveler + User Info */}
                <div className="p-6 flex flex-col items-center justify-center">
                  <div className="flex items-center justify-center gap-6 mb-6">
                    {/* Traveler */}
                    <div className="flex flex-col items-center">
                      <Image
                        src={
                          order.traveler?.ProfilePictureURL?.replace(
                            ".comprofileMedia",
                            ".com/profileMedia"
                          ) || "/profile.png"
                        }
                        alt="Traveler"
                        width={70}
                        height={70}
                        className="rounded-full border-2 border-[#6466DC] shadow-md object-cover h-[70px]"
                      />
                      <button className="bg-[#6466DC] text-white text-xs mt-2 px-3 py-1 rounded-full">
                        Earned ${order.DeliveryReward || 0}
                      </button>
                      <p className="text-gray-600 text-sm mt-1 truncate w-24 text-center">
                        {order.From_City?.countryName || "Origin"}
                      </p>
                    </div>

                    {/* Plane Icon */}
                    <Plane className="text-[#6466DC] w-7 h-7" />

                    {/* User */}
                    <div className="flex flex-col items-center">
                      <Image
                        src={
                          order.User?.ProfilePictureURL?.replace(
                            ".comprofileMedia",
                            ".com/profileMedia"
                          ) || "/profile2.png"
                        }
                        alt={order.User?.FullName || "User"}
                        width={70}
                        height={70}
                        className="rounded-full border-2 border-[#6466DC] shadow-md object-cover h-[70px]"
                      />
                      <button className="bg-[#6466DC] text-white text-xs mt-2 px-3 py-1 rounded-full">
                        Paid ${order.Price || 0}
                      </button>
                      <p className="text-gray-600 text-sm mt-1 truncate w-24 text-center">
                        {order.To_City?.name || "Destination"},{" "}
                        {order.To_City?.countryName || ""}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <button className="mt-12 border border-[#6466DC] text-[#6466DC] px-8 py-3 rounded-full font-medium hover:bg-[#6466DC] hover:text-white transition-all duration-300">
        Loved by travelers and shoppers worldwide
      </button>
    </section>
  );
}
