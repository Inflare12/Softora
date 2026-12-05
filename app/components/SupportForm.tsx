"use client";

import { useState } from "react";
import type { FormEvent } from "react";

export default function SupportForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/custom-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, type: "Customer support", budget: "", timeline: "" }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");
      setStatus("success");
      setMessage("Your support request has been submitted. Thank you.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your request. Please try again.");
    }
  }

  return (
    <section className="care-support" id="support-form">
      <div className="section-wrap care-support-grid">
        <div>
          <div className="eyebrow"><span className="eyebrow-dot" /> CONTACT THE TEAM</div>
          <h2>Tell us what<br /><span className="gradient-text">you need help with.</span></h2>
          <p>Include enough detail for us to understand the issue. Please do not include passwords, payment details, or private customer records.</p>
        </div>
        <form className="request-form" onSubmit={handleSubmit}>
          <div className="form-heading"><span>SOFTORA / CUSTOMER CARE</span><h3>Support request</h3></div>
          <div className="form-grid">
            <label>Your name *<input name="name" required maxLength={100} placeholder="Your name" /></label>
            <label>Email address *<input name="email" type="email" required maxLength={254} placeholder="you@example.com" /></label>
            <label>Product / area
              <select name="business" defaultValue="Softora Business Suite">
                <option>Softora Business Suite</option><option>Website / download</option><option>Custom software project</option><option>Other</option>
              </select>
            </label>
            <label>App version or device<input name="details" maxLength={2000} placeholder="e.g. v0.1.0, Windows 11 (optional)" /></label>
            <label className="form-full">How can we help? *<textarea name="problem" required minLength={15} maxLength={3000} rows={5} placeholder="Describe what happened, what you expected, and any error message..." /></label>
          </div>
          <div className="form-honeypot" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <button className="button button-primary form-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Submit support request"} <span className="arrow">↗</span></button>
          <p className={`form-message ${status}`} role="status" aria-live="polite">{message}</p>
          <p className="form-privacy">Support submissions are delivered only when Softora's email service is configured.</p>
        </form>
      </div>
    </section>
  );
}
