"use client";

import { useState, useEffect, useRef } from "react";
import { X } from "lucide-react";
import {
  getAuth,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  signInWithCredential,
  PhoneAuthProvider,
} from "firebase/auth";
import { initializeApp, getApps, getApp } from "firebase/app";

// Firebase config
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Helper function to safely get the Firebase app
const getFirebaseApp = () => {
  const apps = getApps();
  if (apps.length === 0) {
    try {
      return initializeApp(firebaseConfig);
    } catch (error) {
      console.error("Firebase initialization error:", error);
      return null;
    }
  } else {
    return getApp(); // Get the existing app
  }
};

// ... (GoogleIcon and AppleIcon components remain the same) ...
const GoogleIcon = () => (
  <svg className="w-5 h-5 mr-3" viewBox="0 0 48 48">
    <path
      fill="#FFC107"
      d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"
    ></path>
    <path
      fill="#FF3D00"
      d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"
    ></path>
    <path
      fill="#4CAF50"
      d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"
    ></path>
    <path
      fill="#1976D2"
      d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571l6.19,5.238C42.012,36.494,44,30.638,44,24C44,22.659,43.862,21.35,43.611,20.083z"
    ></path>
  </svg>
);

const AppleIcon = () => (
  <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 24 24">
    <path d="M19.33,16.25c-1.33,0-2.33.7-3.41,2.08-.9,1.2-1.58,2.83-2.5,2.83-.92,0-1.5-.92-2.5-2.08-1.08-1.25-1.92-2.17-3.42-2.17-1.5,0-2.83,1.08-3.91,3.25-.17.33.08.75.42.92.33.16.75-.09.92-.42,1-2,2.08-2.75,3.58-2.75,1.25,0,2.17.83,3.25,2.08.92,1.2,1.67,2.75,2.75,2.75s1.5-1.5,2.42-2.75c1-1.25,2-2.08,3.25-2.08,1.5,0,2.5,1,3.5,2.75.17.33.59.58.92.41.33-.17.58-.59.41-.92-1.08-2.17-2.41-3.25-3.91-3.25Zm-7.33-1.83c1.75,0,3.17-1.5,3.17-3.42s-1.42-3.5-3.17-3.5-3.17,1.58-3.17,3.5,1.42,3.42,3.17,3.42Z" />
  </svg>
);

export default function AuthModal({ onClose, onLoginSuccess }) {
  
  // FIX: Saari states/hooks component ke ANDAR honi chahiye
  const [step, setStep] = useState(1);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [verificationId, setVerificationId] = useState(null);
  const [isConsentChecked, setIsConsentChecked] = useState(false);

  // FIX: Race condition ko rokne ke liye state
  const [isFirebaseReady, setIsFirebaseReady] = useState(false);
  
  // FIX: Ref ko component ke andar define karein
  const appRef = useRef(null);

  useEffect(() => {
    // Initialize App on mount and store in ref
    if (!appRef.current) {
      const app = getFirebaseApp();
      if (app) {
        appRef.current = app;
        console.log("Firebase App initialized and stored in ref.");
        // FIX: Firebase ready ho gaya, state update karo
        setIsFirebaseReady(true);
      } else {
        console.error("Failed to initialize Firebase in useEffect.");
        setError("Internal error. Please refresh.");
      }
    }

    // Cleanup for reCAPTCHA (runs when modal closes)
    return () => {
      if (window.recaptchaVerifier) {
        try {
          window.recaptchaVerifier.clear();
          console.log("reCAPTCHA cleared on modal close.");
        } catch (error) {
          console.error("Error clearing reCAPTCHA:", error);
        }
      }
    };
  }, []); // Empty dependency array, runs once on mount

  // Google Sign-In
  const handleGoogleSignIn = () => {
    // ... (logic is fine, no changes)
    setIsLoading(true);
    setError("");
    const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

    if (!window.google) {
      setError("Google SDK not loaded yet.");
      setIsLoading(false);
      return;
    }

    try {
      const tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: "openid profile email",
        ux_mode: "popup",
        callback: (response) => {
          if (response.access_token) {
            console.log("Access Token:", response.access_token);
            setStep(2);
          } else {
            setError("Google Sign-in failed or canceled.");
          }
          setIsLoading(false);
        },
      });

      tokenClient.requestAccessToken();
    } catch (err) {
      console.error("Google Sign-in error:", err);
      setError("Failed to initiate Google Sign-in.");
      setIsLoading(false);
    }
  };

  // Apple Sign-In
  const handleAppleSignIn = async () => {
    // ... (logic is fine, no changes)
    setIsLoading(true);
    setError("");
    try {
      console.warn("Apple Sign-In logic needs to be implemented.");
      setError("Apple Sign-In is not yet implemented.");
    } catch (err)
 {
      setError("Failed to sign in with Apple.");
    } finally {
      setIsLoading(false);
    }
  };

  // Phone Number submission
  const handlePhoneSubmit = async () => {
    // ... (validation logic is fine, no changes) ...
    if (!phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }
    const phoneRegex = /^(?:92)?[3]{1}[0-9]{9}$/;
    let formattedPhone = phone.trim();
    if (formattedPhone.startsWith("0")) {
      formattedPhone = `92${formattedPhone.substring(1)}`;
    } else if (formattedPhone.length === 10 && formattedPhone.startsWith("3")) {
      formattedPhone = `92${formattedPhone}`;
    }
    if (!phoneRegex.test(formattedPhone.replace(/^\+/, ""))) {
      setError(
        "Please enter a valid PK phone number (e.g., 923xxxxxxxxx or 03xxxxxxxxx)."
      );
      return;
    }
    formattedPhone = `+${formattedPhone}`;
    if (!isConsentChecked) {
      setError("You must agree to receive OTP via SMS.");
      return;
    }
    // ... (validation logic end)

    setIsProcessing(true);
    setError("");

    try {
      // FIX: Check karein ke Firebase ready hai
      if (!isFirebaseReady || !appRef.current) {
        throw new Error("Firebase App is not ready. Please refresh.");
      }
      
      // Get a FRESH auth instance from the app
      const auth = getAuth(appRef.current);

      // Clear old verifier if it exists
      if (window.recaptchaVerifier) {
        window.recaptchaVerifier.clear();
      }

      console.log("Initializing reCAPTCHA for phone auth...");

      const verifier = new RecaptchaVerifier(
        "recaptcha-container",
        { size: "invisible" },
        auth // This object is now guaranteed to be valid
      );

      window.recaptchaVerifier = verifier;

      console.log(`Sending OTP to ${formattedPhone}...`);

      const confirmationResult = await signInWithPhoneNumber(
        auth,
        formattedPhone,
        verifier
      );

      setVerificationId(confirmationResult.verificationId);
      console.log("OTP sent!");
      setStep(3);
    } catch (err) {
      // This is where the error was happening.
      setError("Error sending OTP. Please try again.");
      console.error("Error during phone auth:", err); // This log is crucial
    } finally {
      setIsProcessing(false);
    }
  };

  // OTP verification
  const handleVerifyOTP = async () => {
    // ... (validation logic is fine, no changes) ...
    if (!otp.trim() || otp.length < 6) {
      setError("Please enter the 6-digit OTP.");
      return;
    }
    if (!verificationId) {
      setError("Verification process error. Please go back and try again.");
      setIsProcessing(false);
      return;
    }
    // ... (validation logic end)

    setIsProcessing(true);
    setError("");

    try {
      // Get auth from the app ref
      if (!appRef.current) {
        throw new Error("Firebase App is not ready.");
      }
      const auth = getAuth(appRef.current);

      const credential = PhoneAuthProvider.credential(verificationId, otp);
      await signInWithCredential(auth, credential);

      console.log("Phone number verified!");
      onLoginSuccess?.();
      onClose?.();
    } catch (err) {
      setError("Invalid OTP. Please try again.");
      console.error("Error verifying OTP:", err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-sm relative animate-fade-in">
        {/* Single, persistent reCAPTCHA container (hidden) */}
        <div id="recaptcha-container"></div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition"
        >
          <X size={24} />
        </button>

        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800">
            {step === 1 && "Sign In or Create Account"}
            {step === 2 && "Enter Your Phone Number"}
            {step === 3 && "Enter OTP to Verify Your Phone"}
          </h2>
          <p className="mt-2 text-sm text-gray-500">
            {step === 1
              ? "Sign in to continue."
              : step === 2
              ? "Enter your phone number to receive an OTP."
              : `We’ve sent a 6-digit OTP to ${phone}.`}
          </p>
        </div>

        {/* Display initialization error if it exists */}
        {step === 1 && error && (
          <p className="text-sm text-red-500 mt-4 text-center">{error}</p>
        )}

        {/* FIX: Show loading message while Firebase initializes */}
        {step === 1 && !isFirebaseReady && (
          <p className="text-sm text-gray-500 mt-4 text-center">
            Initializing services...
          </p>
        )}

        {/* Step 1: Google/Apple Sign-In */}
        {step === 1 && (
          <>
            <div className="mt-8 space-y-4">
              <button
                onClick={handleGoogleSignIn}
                // FIX: Disable button jab tak Firebase ready na ho
                disabled={isLoading || !isFirebaseReady}
                className="w-full flex items-center justify-center py-3 px-4 font-semibold text-white bg-[#4285F4] rounded-lg hover:bg-[#357ae8] transition-colors disabled:opacity-50"
              >
                <GoogleIcon />
                {isLoading ? "Signing in..." : "Continue with Google"}
              </button>
              <button
                onClick={handleAppleSignIn}
                // FIX: Disable button jab tak Firebase ready na ho
                disabled={isLoading || !isFirebaseReady}
                className="w-full flex items-center justify-center py-3 px-4 font-semibold text-white bg-black rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50"
              >
                <AppleIcon />
                Continue with Apple
              </button>
            </div>
          </>
        )}

        {/* Step 2: Phone Number Input */}
        {step === 2 && (
          <>
            <div className="mt-6">
              <div className="flex items-center border border-gray-300 rounded-lg px-4 py-2 focus-within:ring-2 focus-within:ring-[#6466DC]">
                <span className="text-gray-500">+</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value.replace(/[^0-9]/g, ""))
                  }
                  placeholder="923001234567"
                  className="w-full ml-2 p-0 outline-none border-none"
                  aria-label="Phone number"
                />
                <span className="text-sm font-medium text-gray-500">PK</span>
              </div>

              {error && (
                <p className="text-sm text-red-500 mt-2 text-center">{error}</p>
              )}
            </div>

            <div className="mt-6 flex items-start">
              <input
                type="checkbox"
                id="consent"
                checked={isConsentChecked}
                // FIX: Typo theek kar di (e.target)
                onChange={(e) => setIsConsentChecked(e.target.checked)}
                className="mt-1 h-4 w-4 text-[#6466DC] focus:ring-2 focus:ring-[#6466DC] border-gray-300 rounded"
              />
              <label htmlFor="consent" className="ml-2 text-sm text-gray-500">
                I agree to receive SMS with OTP (One-time passcode) from spacr
                at the provided phone number.
              </label>
            </div>

            <button
              onClick={handlePhoneSubmit}
              className="w-full mt-6 bg-[#6466DC] text-white py-3 rounded-lg font-semibold hover:bg-[#4F57C4] transition-colors disabled:bg-gray-400"
              // FIX: Disable button jab tak Firebase ready na ho
              disabled={isProcessing || !isFirebaseReady}
            >
              {isProcessing ? "Sending OTP..." : "Send SMS"}
            </button>
          </>
        )}

        {/* Step 3: OTP Verification */}
        {step === 3 && (
          <>
            <div className="mt-6">
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, ""))}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                className="w-full text-center tracking-[0.3em] font-semibold text-lg border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-[#6466DC] focus:outline-none"
                aria-label="One-Time Passcode"
              />
              {error && (
                <p className="text-sm text-red-500 mt-2 text-center">{error}</p>
              )}
            </div>

            <button
              onClick={handleVerifyOTP}
              className="w-full mt-6 bg-[#6466DC] text-white py-3 rounded-lg font-semibold hover:bg-[#4F57C4] transition-colors disabled:bg-gray-400"
              disabled={isProcessing}
            >
              {isProcessing ? "Verifying..." : "Verify OTP"}
            </button>

            <button
              onClick={() => {
                setStep(2);
                setError("");
                setOtp("");
              }}
              className="w-full mt-3 text-sm text-gray-600 hover:text-black"
            >
              Change Phone Number
            </button>
          </>
        )}
      </div>
    </div>
  );
}

