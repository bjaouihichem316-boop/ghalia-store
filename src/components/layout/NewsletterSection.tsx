"use client";

import { useState } from "react";
import { Mail, Check } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("idle");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setStatus("success");
        setMessage("Thank you for subscribing!");
        setEmail("");
      } else {
        const data = await res.json();
        setStatus("error");
        setMessage(data.error || "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again.");
    }
  };

  return (
    <section className="bg-stone-100 py-20">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <Mail className="text-amber-600" size={28} />
        </div>
        <h2 className="text-3xl lg:text-4xl font-serif font-bold text-stone-900 mb-4">
          Join Our Circle
        </h2>
        <p className="text-stone-600 mb-8 max-w-md mx-auto">
          Be the first to discover new collections, artisan stories, and exclusive offers. 
          Every subscriber is part of the Ghalia family.
        </p>

        {status === "success" ? (
          <div className="flex items-center justify-center gap-2 text-green-600 bg-green-50 rounded-lg py-3 px-4">
            <Check size={20} />
            <span className="font-medium">{message}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 border border-stone-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:border-transparent outline-none text-sm"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-amber-600 text-white font-medium rounded-lg hover:bg-amber-700 transition-colors text-sm whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}

        {status === "error" && (
          <p className="text-red-500 text-sm mt-3">{message}</p>
        )}
      </div>
    </section>
  );
}
