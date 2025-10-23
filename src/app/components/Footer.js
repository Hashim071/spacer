"use client";

import Image from "next/image";
import Link from "next/link";
import { Icon } from "@iconify/react";
import { useEffect, useState } from "react";
import { MapPin, Mail } from "lucide-react";

export default function Footer() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const quickLinks = [
    { title: "What is spacr?", href: "#" },
    { title: "How spacr works?", href: "#" },
    { title: "Trust and Safety", href: "#" },
  ];

  const contactDetails = [
    {
      icon: <MapPin size={16} className="text-gray-300" />,
      text: "Islamabad, PAKISTAN",
      href: "#",
    },
    {
      icon: <Mail size={16} className="text-gray-300" />,
      text: "admin@spacr.com",
      href: "mailto:admin@spacr.com",
    },
  ];

  const socialLinks = [
    { icon: "logos:facebook", href: "#" },
    { icon: "skill-icons:instagram", href: "#" },
    { icon: "devicon:linkedin", href: "#" },
  ];

  // Hydration error se bachne ke liye
  if (!mounted) return null;

  return (
    <footer className="bg-[#36478F] text-white font-poppins">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Left Column: Logo and Description */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
            <Link href="/" className="mb-4">
              <Image
                src="/footer.png"
                alt="spacr Logo"
                width={56}
                height={56}
                className="object-contain"
              />
            </Link>
            <p className="text-sm text-gray-300 max-w-xs">
              Connecting Travellers and Shoppers Globally. Find better deals,
              unlock new journeys.
            </p>
          </div>

          {/* Middle Columns: Links */}
          <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-semibold text-white">Quick Links</h4>
              <ul className="mt-4 space-y-3">
                {quickLinks.map((link) => (
                  <li key={link.title}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-300 hover:text-white transition"
                    >
                      {link.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold text-white">Contact</h4>
              <ul className="mt-4 space-y-3">
                {contactDetails.map((item) => (
                  <li key={item.text}>
                    <Link
                      href={item.href}
                      className="text-sm text-gray-300 hover:text-white transition flex items-center gap-3"
                    >
                      {item.icon}
                      <span>{item.text}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <button className="mt-4 bg-[#FCD830] text-[#36478F] px-5 py-1.5 rounded-full font-semibold hover:brightness-95 transition text-sm">
                Whatsapp
              </button>
            </div>

            {/* App Download Section for larger screens */}
            <div className="col-span-2 sm:col-span-1">
              <h4 className="font-semibold text-white">Download App</h4>
              <div className="mt-4 flex flex-col space-y-3">
                <Link href="#" className="hover:opacity-90">
                  <Image
                    src="/googleplay.png"
                    alt="Google Play"
                    width={120}
                    height={40}
                    className="object-contain"
                  />
                </Link>
                <Link href="#" className="hover:opacity-90">
                  <Image
                    src="/appstore.png"
                    alt="App Store"
                    width={120}
                    height={40}
                    className="object-contain"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section: Copyright and Socials */}
        <div className="mt-12 pt-8 border-t border-white/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-gray-300 text-center md:text-left">
            © {new Date().getFullYear()} spacr. All Rights Reserved.
            <Link
              href="/privacy-policy"
              className="underline hover:text-white ml-2"
            >
              Privacy Policy
            </Link>
          </p>
          <div className="flex gap-4">
            {socialLinks.map((social) => (
              <Link
                key={social.icon}
                href={social.href}
                className="text-gray-300 hover:text-white transition"
              >
                <Icon icon={social.icon} className="w-6 h-6" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { Icon } from "@iconify/react";
// import { useEffect, useState } from "react";
// import { MapPin, Mail, Phone } from "lucide-react";

// export default function Footer() {
//   const [mounted, setMounted] = useState(false);

//   useEffect(() => {
//     setMounted(true);
//   }, []);

//   const contactDetails = [
//     {
//       icon: <MapPin size={16} className="text-gray-400" />,
//       text: "Dubai, UAE",
//       href: "#",
//     },
//     {
//       icon: <Mail size={16} className="text-gray-400" />,
//       text: "admin@spacr.com",
//       href: "mailto:admin@spacr.com",
//     },
//   ];

//   if (!mounted) return null;

//   return (
//     <footer className="bg-[#36478F] text-white py-10 px-4 sm:px-8 lg:px-20">
//       <div className="max-w-7xl mx-auto flex flex-col justify-between space-y-10">
//         {/* ====== TOP SECTION ====== */}
//         <div className="flex flex-col md:flex-row justify-between items-start text-center md:text-left gap-6">
//           {/* ✅ NEW LEFT COLUMN (Formerly Right) */}
//           <div className="flex flex-col items-center md:items-start space-y-4">
//             {/* 1. Icon Sab Se Ooper */}
//             <Image
//               src="/footer.png"
//               alt="Footer Logo"
//               width={56}
//               height={56}
//               className="object-contain"
//             />
//             <h4 className="font-semibold text-lg">Get in Touch</h4>
//             <div className="flex gap-4 justify-center md:justify-start">
//               <Link href="#" className="hover:opacity-90 transition">
//                 <Icon icon="logos:facebook" className="w-6 h-6 sm:w-7 sm:h-7" />
//               </Link>
//               <Link href="#" className="hover:opacity-90 transition">
//                 <Icon
//                   icon="skill-icons:instagram"
//                   className="w-6 h-6 sm:w-7 sm:h-7"
//                 />
//               </Link>
//               <Link href="#" className="hover:opacity-90 transition">
//                 <Icon
//                   icon="devicon:linkedin"
//                   className="w-6 h-6 sm:w-7 sm:h-7"
//                 />
//               </Link>
//             </div>
//             {/* 2. Text Beech Mein */}
//             {/* <p className="text-sm mt-4 text-gray-200">
//               Connecting Travellers and Shoppers Globally
//             </p> */}
//           </div>

//           <div className="flex flex-col items-center justify-center text-center space-y-4">
//             <h4 className="font-semibold text-lg mb-1">Quick Links</h4>
//             <ul className="mt-4 space-y-3 text-gray-200 text-sm">
//               {["what is spacr?", "How spacr works?", "Trust and Safety"].map(
//                 (item, i) => (
//                   <li key={i}>
//                     <Link href="#" className="hover:opacity-80 transition">
//                       {item}
//                     </Link>
//                   </li>
//                 )
//               )}
//             </ul>
//           </div>

//           <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
//             <h4 className="font-semibold text-lg mb-1">Contact</h4>
//             <ul className="mt-4 space-y-3 text-gray-200 text-sm">
//               {contactDetails.map((item, i) => (
//                 <li key={i}>
//                   <Link
//                     href={item.href}
//                     className="hover:opacity-80 transition flex items-center justify-center md:justify-start gap-3"
//                   >
//                     {item.icon}
//                     <span>{item.text}</span>
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//             <button className="bg-[#FCD830] text-[#36478F] px-5 py-1.5 rounded-full font-semibold hover:brightness-95 transition text-sm">
//               Whatsapp
//             </button>
//           </div>
//         </div>

//         {/* ====== BOTTOM SECTION ====== */}
//         <div className="flex flex-col md:flex-row justify-between items-center pt-6 border-t border-white/20 gap-6">
//           <p className="text-xs text-gray-300 text-center md:text-left">
//             © 2024 All Rights Reserved.{" "}
//             <span className="underline cursor-pointer hover:opacity-80">
//               Privacy Policy
//             </span>
//           </p>

//           <div className="flex flex-wrap justify-center gap-3">
//             <Image
//               src="/googleplay.png"
//               alt="Google Play"
//               width={110}
//               height={36}
//               className="hover:opacity-90 object-contain"
//             />
//             <Image
//               src="/appstore.png"
//               alt="App Store"
//               width={110}
//               height={36}
//               className="hover:opacity-90 object-contain"
//             />
//             <Icon
//               icon="logos:app-store"
//               className="w-[110px] h-[36px] hover:opacity-90"
//             />
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }
