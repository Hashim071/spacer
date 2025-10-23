"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function ClientLayout({ children }) {
  const pathname = usePathname();

  // Hide Navbar/Footer for admin & login pages
  const hideLayout =
    pathname.startsWith("/admin");

  return (
    <>
      {/* {!hideLayout && <Navbar />} */}
      <main>{children}</main>
      {!hideLayout && <Footer />}
    </>
  );
}
