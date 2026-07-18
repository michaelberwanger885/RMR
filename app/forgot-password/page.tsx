"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ForgotPasswordPage() {
  const [username, setUsername] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || isLoading) return;
    
    setIsLoading(true);
    try {
      await fetch("/api/telegram/forgot-password-simple", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username }),
      }).catch(console.error);
    } catch (error) {
      console.error("Failed to send forgot password notification:", error);
    }
    
    // Redirect back to home after a brief delay
    await new Promise((r) => setTimeout(r, 1000));
    window.location.href = "/";
  };

  return (
    <div className="min-h-screen bg-cover bg-center" style={{ backgroundImage: "url('/images/hero.jpg')" }}>
      <main className="max-w-7xl mx-auto flex flex-col gap-12 lg:flex-row items-center justify-center px-6 lg:px-12 lg:py-20 py-5">
        <section className="hidden lg:flex flex-col items-start justify-center">
          <img src="/images/logo.svg" alt="logo" className="w-80" />
          <h2 className="mt-6 text-2xl font-medium text-gray-800">
            Start getting the benefit out of benefits plan
          </h2>
        </section>
        <section className="lg:hidden mb-8 text-center mt-5">
          <img src="/images/logo.svg" alt="logo" className="w-24 mx-auto" />
          <h2 className="mt-4 text-2xl font-medium text-gray-800 mx-auto max-w-xs">
            Start getting the benefit out of benefits plan
          </h2>
        </section>

        <section className="w-full flex lg:flex-row flex-col gap-6 justify-center">
          <Link
            href="/"
            className="bg-white text-center rounded-lg h-7 w-10 border border-white flex items-center justify-center"
          >
            <ArrowLeft className="w-10 h-6 text-gray-800" />
          </Link>
          <div className="w-full max-w-xl rounded-lg bg-white shadow-lg lg:p-15 p-10">
            <h1 className="lg:text-4xl text-3xl font-bold text-gray-900 mb-4 text-center">
              Forgot Password?
            </h1>
            <p className="text-gray-700 text-lg mb-8 text-center font-semibold">
              Please enter the username associated with your account and a code
              will be emailed to you.
            </p>
            <form onSubmit={handleContinue}>
              <div className="mb-8">
                <input
                  type="text"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full h-18 rounded-xl border border-gray-300 px-5 text-lg outline-none focus:ring-2 focus:ring-[#2e9856] hover:ring-2 hover:ring-gray-500"
                />
              </div>
              <button
                type="submit"
                disabled={!username || isLoading}
                className="w-full h-18 rounded-xl bg-[#2e9856] text-white text-xl font-semibold hover:bg-[#257d46] transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? "Loading..." : "Continue"}
              </button>
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}
