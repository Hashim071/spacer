// // src/components/HotPicks.js

// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";

// export default function HotPicks() {
//   const [orders, setOrders] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchHotPicks = async () => {
//       try {
//         // ✅ API call ko limit=3 par set kiya hai taake design se match kare
//         const response = await fetch(
//           "https://api-v2.spa-cr.com/api/v2/admin/all-orders?page=1&limit=3&createdBy=user&sort=desc&sortBy=CreatedAt",
//           {
//             headers: {
//               Authorization: "Bearer 12348731896329527347359023",
//               "Admin-Secret": "YOUR_ACTUAL_ADMIN_SECRET_HERE",
//             },
//           }
//         );

//         if (!response.ok) {
//           throw new Error(
//             `API se hot picks fetch nahi ho sake. Status: ${response.status}`
//           );
//         }

//         const result = await response.json();
//         setOrders(result.data || []);
//       } catch (err) {
//         console.error("Failed to fetch hot picks:", err);
//         setError(err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchHotPicks();
//   }, []);

//   // Helper function to create a slightly higher "original" price
//   const getOriginalPrice = (price) => {
//     return (price * 1.25).toFixed(2);
//   };

//   const getBrandName = (productName) => {
//     if (!productName) return "Brand";
//     const words = productName.split(" ");
//     return words[0]; // Pehla lafz brand ke tor par istemal karein
//   };

//   if (loading) {
//     return (
//       <section className="bg-[#6466DC] py-16 px-5 sm:px-10 lg:px-20 text-center text-white">
//         Loading Hot Picks...
//       </section>
//     );
//   }

//   if (error) {
//     return (
//       <section className="bg-[#6466DC] py-16 px-5 sm:px-10 lg:px-20 text-center text-red-300">
//         Error: {error}
//       </section>
//     );
//   }

//   return (
//     <section className="relative bg-[#6466DC] py-16 px-5 sm:px-10 lg:px-20 overflow-hidden">
//       {/* Decorative background image */}
//       <div className="absolute inset-0 flex justify-center items-center -z-10 opacity-40">
//         <Image
//           src="/iss.png" // Make sure this image is in your /public folder
//           alt="Background decorative waves"
//           width="1000"
//           height="1000"
//           className="object-contain"
//         />
//       </div>

//       <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-10 items-stretch">
//         {/* LEFT PANEL */}
//         <div className="bg-[#4F57C4] rounded-[24px] p-8 sm:p-10 text-white flex flex-col justify-between w-full lg:w-[320px] min-h-[320px] lg:h-auto shadow-md text-center lg:text-left relative z-10">
//           <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-tight">
//             Hot Picks <br /> of the Day.
//           </h2>
//           <a
//             href="/create-order"
//             className="w-full py-2 px-4 font-semibold text-white bg-[#5A67D8] rounded-md hover:bg-opacity-90 transition-colors mt-4"
//           >
//             Want something else?
//           </a>
//         </div>

//         {/* RIGHT GRID - Dynamic Data */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 flex-1 relative z-10">
//           {orders.map((order) => (
//             <div
//               key={order.Id}
//               className="bg-white rounded-[24px] p-5 sm:p-6 shadow-lg flex flex-col w-full max-w-[320px] sm:max-w-none mx-auto hover:scale-[1.02] transition-transform"
//             >
//               <div className="relative bg-[#B4D3F8] rounded-[20px] flex justify-center items-center h-[180px] sm:h-[200px]">
//                 {/* ✅ "IsTrending" flag ke hisab se tag dikhayein, warna "New" dikhayein */}
//                 <span className="absolute top-3 left-3 bg-[#6466DC] text-white text-xs font-semibold px-3 py-1 rounded-full">
//                   {order.IsTrending ? "Best Seller" : "New"}
//                 </span>
//                 <Image
//                   src={order.medias[0]?.url || "/shoe.png"}
//                   alt={order.ProductName}
//                   width="200"
//                   height="200"
//                   className="object-contain max-h-[80%]"
//                 />
//               </div>
//               <div className="mt-5 flex flex-col flex-grow">
//                 <p className="text-[#6466DC] text-sm font-medium">
//                   {getBrandName(order.ProductName)}
//                 </p>
//                 <h3 className="font-semibold text-[16px] leading-snug text-black flex-grow">
//                   {order.ProductName}
//                 </h3>
//                 <p className="text-sm text-gray-400 mt-2">Price</p>
//                 <div className="flex items-center justify-between mt-1">
//                   <span className="text-[#000] font-bold text-lg">
//                     ${order.Price.toFixed(2)}
//                   </span>
//                   <span className="text-gray-400 line-through">
//                     ${getOriginalPrice(order.Price)}
//                   </span>
//                 </div>
//                 <a
//                   href="/create-order" // Aap isay dynamic link bhi bana sakte hain
//                   className="inline-block w-full bg-black text-white mt-4 py-2 rounded-full font-medium text-center hover:opacity-90 transition"
//                 >
//                   Order Now
//                 </a>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { fetchHotPicks } from "@/lib/api"; // ✅ central API helper import

export default function HotPicks() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchHotPicks(3)
      .then(setOrders)
      .catch((err) => {
        console.error("Failed to fetch hot picks:", err);
        setError(err.message);
      })
      .finally(() => setLoading(false));
  }, []);

  const getOriginalPrice = (price) => (price * 1.25).toFixed(2);
  const getBrandName = (productName) =>
    productName ? productName.split(" ")[0] : "Brand";

  if (loading)
    return (
      <section className="bg-[#6466DC] py-16 px-5 sm:px-10 lg:px-20 text-center text-white">
        Loading Hot Picks...
      </section>
    );

  if (error)
    return (
      <section className="bg-[#6466DC] py-16 px-5 sm:px-10 lg:px-20 text-center text-red-300">
        Error: {error}
      </section>
    );

  return (
    <section className="relative bg-[#6466DC] py-16 px-5 sm:px-10 lg:px-20 overflow-hidden">
      {/* Background Decorative Image */}
      <div className="absolute inset-0 flex justify-center items-center -z-10 opacity-40">
        <Image
          src="/iss.png"
          alt="Background decorative waves"
          width="1000"
          height="1000"
          className="object-contain"
        />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8 lg:gap-10 items-stretch">
        {/* Left Panel */}
        <div className="bg-[#4F57C4] rounded-[24px] p-8 sm:p-10 text-white flex flex-col justify-between w-full lg:w-[320px] min-h-[320px] lg:h-auto shadow-md text-center lg:text-left relative z-10">
          <h2 className="text-[28px] sm:text-[36px] font-extrabold leading-tight">
            Hot Picks <br /> of the Day.
          </h2>
          <a
            href="/create-order"
            className="w-full py-2 px-4 font-semibold text-white bg-[#5A67D8] rounded-md hover:bg-opacity-90 transition-colors mt-4"
          >
            Want something else?
          </a>
        </div>

        {/* Right Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 flex-1 relative z-10">
          {orders.map((order) => (
            <div
              key={order.Id}
              className="bg-white rounded-[24px] p-5 sm:p-6 shadow-lg flex flex-col w-full max-w-[320px] sm:max-w-none mx-auto hover:scale-[1.02] transition-transform"
            >
              {/* Product Image */}
              <div className="relative bg-[#B4D3F8] rounded-[20px] flex justify-center items-center h-[180px] sm:h-[200px]">
                <span className="absolute top-3 left-3 bg-[#6466DC] text-white text-xs font-semibold px-3 py-1 rounded-full">
                  {order.IsTrending ? "Best Seller" : "New"}
                </span>
                <Image
                  src={order.medias?.[0]?.url || "/shoe.png"}
                  alt={order.ProductName || "Product"}
                  width="200"
                  height="200"
                  className="object-contain max-h-[80%]"
                />
              </div>

              {/* Product Details */}
              <div className="mt-5 flex flex-col flex-grow">
                <p className="text-[#6466DC] text-sm font-medium">
                  {getBrandName(order.ProductName)}
                </p>
                <h3 className="font-semibold text-[16px] leading-snug text-black flex-grow">
                  {order.ProductName}
                </h3>
                <p className="text-sm text-gray-400 mt-2">Price</p>

                <div className="flex items-center justify-between mt-1">
                  <span className="text-[#000] font-bold text-lg">
                    ${order.Price?.toFixed(2) || "0.00"}
                  </span>
                  <span className="text-gray-400 line-through">
                    ${getOriginalPrice(order.Price || 0)}
                  </span>
                </div>

                <a
                  href="/create-order"
                  className="inline-block w-full bg-black text-white mt-4 py-2 rounded-full font-medium text-center hover:opacity-90 transition"
                >
                  Order Now
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

