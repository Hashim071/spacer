"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { getAuth, signInWithCredential, PhoneAuthProvider } from "firebase/auth";

export default function OTPVerificationModal({ verificationId, onClose, onSubmit }) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const handleVerifyOTP = async () => {
    if (!otp.trim()) {
      setError("Please enter the OTP.");
      return;
    }

    setIsProcessing(true);
    setError("");

    try {
      const auth = getAuth();
      const credential = PhoneAuthProvider.credential(verificationId, otp);

      // Verify OTP
      await signInWithCredential(auth, credential);
      console.log("Phone number verified!");

      onSubmit?.();
      onClose?.();
    } catch (err) {
      setError("Error verifying OTP, please try again.");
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
          <h2 className="text-2xl font-bold text-gray-800">Enter OTP to verify your phone</h2>
          <p className="mt-2 text-sm text-gray-500">
            We’ve sent a One-Time Passcode (OTP) to your phone number.
          </p>
        </div>

        <div className="mt-6">
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#6466DC] focus:outline-none"
          />
          {error && <p className="text-sm text-red-500 mt-2">{error}</p>}
        </div>

        <button
          onClick={handleVerifyOTP}
          className="w-full mt-6 bg-[#6466DC] text-white py-2 rounded-lg font-semibold hover:bg-[#4F57C4] transition"
          disabled={isProcessing}
        >
          {isProcessing ? "Verifying..." : "Verify OTP"}
        </button>
      </div>
    </div>
  );
}
