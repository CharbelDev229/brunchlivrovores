"use client";
import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail]     = useState("");
  const [status, setStatus]   = useState<"idle"|"loading"|"ok"|"error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    // TODO: connecter au backend
    await new Promise((r) => setTimeout(r, 900));
    setStatus("ok");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md w-full mx-auto">
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Votre adresse email"
        disabled={status === "loading" || status === "ok"}
        className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-brunch-cream/25
                   text-brunch-cream placeholder:text-brunch-cream/40 outline-none
                   focus:border-brunch-gold focus:ring-2 focus:ring-brunch-gold/20 transition text-sm"
      />
      <button
        type="submit"
        disabled={status === "loading" || status === "ok"}
        className="bg-white text-black rounded-full p-5 whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "loading" ? "..." : status === "ok" ? "✅ Inscrit !" : "Je m'inscris"}
      </button>
    </form>
  );
}
