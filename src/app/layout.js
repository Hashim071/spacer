import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import ClientLayout from "./components/ClientLayout";

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Spacer Clone",
  description: "Perfect Spacer-style Navbar & Footer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
       <head>
        <script>window.flutterfire_web_sdk_version = '9.22.1';</script>
        {/* ✅ Add this script once to load Google Identity Services */}
        <script
          src="https://accounts.google.com/gsi/client"
          async
          defer
        ></script>

      </head>
      
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white`}
      >
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
