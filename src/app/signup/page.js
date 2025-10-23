// src/app/signup/page.js
"use client";
import Link from "next/link";
import { useState } from "react";

// Helper component for SVG icons (same as login page)
const GoogleIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 48 48">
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
  <svg className="w-6 h-6" viewBox="0 0 24 24">
    <path
      fill="currentColor"
      d="M12.01,2.02c-1.42,0-2.83,0.57-3.8,1.55c-1.58,1.58-2.6,3.8-2.63,5.92c0,0.05,0,0.1,0,0.15c1.4,0.05,2.83-0.42,3.88-1.39c1.37-1.3,2.05-3.1,1.95-4.84C11.35,3.03,11.59,2.02,12.01,2.02z M17.41,10.15c-0.78,2.4-2.6,4.2-4.94,4.79c-0.2,1.8,0.47,3.6,1.67,4.96c0.82,0.92,1.83,1.59,2.94,1.8c0.02-0.01,0.04-0.02,0.06-0.03c1.07-0.2,2.04-0.67,2.83-1.42c1.78-1.7,2.15-4.32,1.17-6.4C20.25,11.83,18.81,10.63,17.41,10.15z M9.94,9.08C8.5,9.4,7.02,10.23,5.98,11.53c-1.78,2.22-1.71,5.32,0.2,7.4c0.98,1.06,2.25,1.7,3.58,1.71c1.32-0.02,2.6-0.65,3.54-1.68c-1.18-0.96-2-2.37-2.19-3.9c-2.39-0.45-4.22-2.2-4.99-4.57C6.06,10.45,6,10.4,6,10.36c0-0.21,0.03-0.42,0.08-0.63C7.2,9.31,8.5,9.02,9.94,9.08z"
    />
  </svg>
);
const FacebookIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24">
    <path
      fill="#1877F2"
      d="M22.675 0h-21.35C.59 0 0 .59 0 1.325v21.35C0 23.41.59 24 1.325 24H12.82v-9.29H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.735 0 1.325-.59 1.325-1.325V1.325C24 .59 23.41 0 22.675 0z"
    />
  </svg>
);

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }
    setError("");
    // Your signup logic here
    console.log({ name, email, password });
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h1 className="text-3xl font-bold text-center text-[#36478F]">
          Create an Account
        </h1>

        {/* Social Login Buttons */}
        <div className="space-y-4">
          <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <GoogleIcon />
            <span className="font-semibold text-gray-700">
              Sign up with Google
            </span>
          </button>
          <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <AppleIcon />
            <span className="font-semibold text-gray-700">
              Sign up with Apple
            </span>
          </button>
          <button className="w-full flex items-center justify-center gap-3 py-3 px-4 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            <FacebookIcon />
            <span className="font-semibold text-gray-700">
              Sign up with Facebook
            </span>
          </button>
        </div>

        {/* "OR" Separator */}
        <div className="flex items-center gap-4">
          <div className="w-full h-px bg-gray-200"></div>
          <span className="text-gray-500 font-medium">or</span>
          <div className="w-full h-px bg-gray-200"></div>
        </div>

        {/* Email Signup Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="text-sm font-medium text-gray-700">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="Your Full Name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#36478F]"
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#36478F]"
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              placeholder="••••••••"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#36478F]"
            />
          </div>
          <div>
            <label
              htmlFor="confirm-password"
              className="text-sm font-medium text-gray-700"
            >
              Confirm Password
            </label>
            <input
              id="confirm-password"
              type="password"
              placeholder="••••••••"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full px-4 py-2 mt-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-[#36478F]"
            />
          </div>
          {error && <p className="text-sm text-red-600 text-center">{error}</p>}
          <div>
            <Link href="/admin/dashboard">
              <button
                type="submit"
                className="w-full py-2 px-4 font-semibold text-white bg-[#36478F] rounded-md hover:bg-opacity-90 transition-colors"
              >
                Create Account
              </button>
            </Link>
          </div>
        </form>

        <p className="text-sm text-center text-gray-600">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-medium text-[#36478F] hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}
