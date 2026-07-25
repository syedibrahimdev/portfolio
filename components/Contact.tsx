"use client";

import { useState } from "react";
import Image from "next/image";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-20 md:py-28 border-t border-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: 5 Cols Direct Contacts & Profile */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-mono text-accent uppercase tracking-wider block mb-2">
                Get in Touch
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-text tracking-tight">
                Let’s Connect
              </h2>
            </div>

            {/* Profile Avatar Card */}
            <div className="flex items-center gap-4 p-3 rounded-xl bg-surface border border-border">
              <div className="w-14 h-14 rounded-lg overflow-hidden border border-border/80 shrink-0 bg-bg">
                <Image
                  src="/profile.png"
                  alt="Syed Ibrahim Ahmed"
                  width={56}
                  height={56}
                  className="w-full h-full object-cover grayscale contrast-110"
                />
              </div>
              <div>
                <h3 className="font-display font-semibold text-sm text-text">
                  Syed Ibrahim Ahmed
                </h3>
                <p className="text-xs font-mono text-muted mt-0.5">
                  AI Systems Builder & ML Engineer
                </p>
              </div>
            </div>

            <p className="text-muted text-sm leading-relaxed font-sans">
              I’m open to AI engineering roles, voice AI infrastructure projects, and multi-agent system deployment. The fastest way to reach me is directly by email.
            </p>

            <div className="editorial-card rounded-xl p-5 space-y-3 font-sans text-xs">
              <a
                href="mailto:syedibrahimahmed27@gmail.com"
                className="flex items-center justify-between p-3 rounded-lg bg-bg border border-border text-text hover:text-accent transition-colors"
              >
                <span className="text-muted font-mono">Email:</span>
                <span className="font-medium text-xs">syedibrahimahmed27@gmail.com</span>
              </a>

              <a
                href="https://github.com/syedibrahimdev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg bg-bg border border-border text-text hover:text-accent transition-colors"
              >
                <span className="text-muted font-mono">GitHub:</span>
                <span className="font-medium text-xs">github.com/syedibrahimdev →</span>
              </a>

              <a
                href="https://linkedin.com/in/syed-ibrahim-ahmed-6aa304247"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg bg-bg border border-border text-text hover:text-accent transition-colors"
              >
                <span className="text-muted font-mono">LinkedIn:</span>
                <span className="font-medium text-xs">LinkedIn Profile →</span>
              </a>
            </div>
          </div>

          {/* Right Column: 7 Cols Contact Form */}
          <div className="lg:col-span-7 editorial-card rounded-xl p-6 md:p-8 space-y-6">
            <h3 className="font-display text-xl font-bold text-text">
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-muted block mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-bg border border-border focus:border-accent text-text text-sm focus:outline-none transition-colors"
                    placeholder="e.g. Alex Vance"
                  />
                </div>
                <div>
                  <label className="text-xs text-muted block mb-1.5">
                    Your Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-bg border border-border focus:border-accent text-text text-sm focus:outline-none transition-colors"
                    placeholder="e.g. alex@company.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted block mb-1.5">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-bg border border-border focus:border-accent text-text text-sm focus:outline-none transition-colors resize-none"
                  placeholder="Tell me about your project or role..."
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="px-6 py-3.5 rounded bg-text text-bg font-medium text-xs hover:opacity-90 transition-opacity disabled:opacity-50"
                >
                  {status === "sending" ? "Sending..." : "Send Message →"}
                </button>
                {status === "success" && (
                  <span className="text-accent text-xs">Message sent successfully.</span>
                )}
                {status === "error" && (
                  <span className="text-red-400 text-xs">Error sending — please email directly.</span>
                )}
              </div>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}