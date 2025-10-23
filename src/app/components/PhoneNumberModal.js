// "use client";

// import { useState } from "react";
// import { X } from "lucide-react";

// export default function PhoneNumberModal({ onClose, onSubmit }) {
//   const [phone, setPhone] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = () => {
//     if (!phone.trim()) {
//       setError("Please enter your phone number.");
//       return;
//     }

//     setError("");
//     console.log("Phone number submitted:", phone);
//     onSubmit?.(phone); // return phone number to parent
//     onClose?.();
//   };

//   return (
//     <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
//       <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-sm relative animate-fade-in">
//         <button
//           onClick={onClose}
//           className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
//         >
//           <X size={24} />
//         </button>

//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-gray-800">Enter Your Phone</h2>
//           <p className="mt-2 text-sm text-gray-500">
//             Please provide your phone number to complete your account setup.
//           </p>
//         </div>

//         <div className="mt-6">
//           <input
//             type="tel"
//             value={phone}
//             onChange={(e) => setPhone(e.target.value)}
//             placeholder="+1 234 567 890"
//             className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#6466DC] focus:outline-none"
//           />
//           {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
//         </div>

//         <button
//           onClick={handleSubmit}
//           className="w-full mt-6 bg-[#6466DC] text-white py-2 rounded-lg font-semibold hover:bg-[#4F57C4] transition"
//         >
//           Continue
//         </button>
//       </div>
//     </div>
//   );
// }



"use client";

import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { getAuth, signInWithPhoneNumber, RecaptchaVerifier } from "firebase/auth";
import { initializeApp } from "firebase/app";

// Firebase setup (from .env)
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);

export default function PhoneNumberModal({ onClose, onSubmit }) {
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [verificationId, setVerificationId] = useState(null);

  // Set up reCAPTCHA verifier
  useEffect(() => {
    const auth = getAuth(app);
    window.recaptchaVerifier = new RecaptchaVerifier("recaptcha-container", {
      size: "invisible",
      callback: (response) => {
        console.log("reCAPTCHA solved", response);
      },
    }, auth);
  }, []);

  const handleSubmit = async () => {
    if (!phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    setIsProcessing(true);
    setError("");

    try {
      const auth = getAuth(app);
      const phoneNumber = phone;

      // Send OTP using Firebase
      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, window.recaptchaVerifier);
      setVerificationId(confirmationResult.verificationId); // Store the verification ID
      console.log("OTP sent!");

      // Show OTP verification modal (you'll trigger this in the parent component)
      onSubmit?.(phone);
    } catch (err) {
      setError("Error sending OTP, please try again.");
      console.error(err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-md relative animate-fade-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
        >
          <X size={24} />
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">Verify your phone number</h2>
          <p className="mt-2 text-sm text-gray-500">
            This allows users, travelers to quickly reach you. Your number won't be shared with community members until your order is confirmed.
          </p>
        </div>

        <div className="mt-6">
          <div className="flex items-center border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#6466DC]">
            <span className="text-xl text-[#6466DC]">+ </span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              className="w-full ml-2 outline-none border-none"
            />
            <span className="text-[#6466DC]">PK</span>
          </div>

          {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
        </div>

        <div className="mt-6" id="recaptcha-container"></div>

        <button
          onClick={handleSubmit}
          className="w-full mt-6 bg-[#6466DC] text-white py-2 rounded-lg font-semibold hover:bg-[#4F57C4] transition"
          disabled={isProcessing}
        >
          {isProcessing ? "Sending OTP..." : "Send SMS"}
        </button>
      </div>
    </div>
  );
}
