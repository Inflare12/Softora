"use client";

import { FormEvent, useState } from "react";

export default function RequestForm() {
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
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Something went wrong.");
      setStatus("success");
      setMessage("Your request has been received. Thank you for contacting Softora.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error ? error.message : "Unable to send your request. Please try again.");
    }
  }

  return (
    <section className="request-section" id="request">
      <div className="request-wrap">
        <div className="request-intro">
          <div className="eyebrow"><span className="eyebrow-dot" /> START A CONVERSATION</div>
          <h2>Tell us what you<br /><span className="gradient-text">want to make easier.</span></h2>
          <p>Share the task, challenge, or idea. We'll review your requirements and get back to you to discuss the next step.</p>
          <div className="request-promise"><span>01</span> No commitment required to submit an enquiry.</div>
          <div className="request-promise"><span>02</span> We'll clarify the scope before proposing a build.</div>
        </div>
        <form className="request-form" onSubmit={handleSubmit}>
          <div className="form-heading"><span>SOFTORA / CUSTOM REQUEST</span><h3>Project details</h3></div>
          <div className="form-grid">
            <label>Your name *<input name="name" required maxLength={100} placeholder="e.g. Rahul Sharma" /></label>
            <label>Email address *<input name="email" type="email" required maxLength={254} placeholder="you@example.com" /></label>
            <label>Business / organisation<input name="business" maxLength={120} placeholder="Business name (optional)" /></label>
            <label>Type of software
              <select name="type" defaultValue="Custom business software">
                <option>Custom business software</option><option>Website or web app</option><option>Desktop software</option><option>Mobile app</option><option>Automation / internal tool</option><option>Not sure yet</option>
              </select>
            </label>
            <label className="form-full">What problem do you want to solve? *<textarea name="problem" required minLength={15} maxLength={3000} rows={4} placeholder="Describe the task that takes too much time or the problem you want software to solve..." /></label>
            <label>Approximate budget
              <select name="budget" defaultValue="Not sure yet">
                <option>Not sure yet</option><option>Under ₹1,000</option><option>₹1,000–₹5,000</option><option>₹5,000–₹15,000</option><option>₹15,000–₹50,000</option><option>₹50,000+</option>
              </select>
            </label>
            <label>When do you need it?
              <select name="timeline" defaultValue="Flexible">
                <option>Flexible</option><option>Within 1–2 weeks</option><option>Within a month</option><option>Within 2–3 months</option><option>Just exploring</option>
              </select>
            </label>
            <label className="form-full">Anything else? <textarea name="details" maxLength={2000} rows={3} placeholder="Useful features, devices, examples, or other details (optional)." /></label>
          </div>
          <div className="form-honeypot" aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
          <button className="button button-primary form-submit" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending request..." : "Send project request"} <span className="arrow">↗</span></button>
          <p className={`form-message ${status}`} role="status" aria-live="polite">{message}</p>
          <p className="form-privacy">Please don't include passwords, payment details, or sensitive personal information.</p>
        </form>
      </div>
    </section>
  );
}
