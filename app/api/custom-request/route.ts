import { NextResponse } from "next/server";

export const runtime = "nodejs";

type RequestBody = {
  name?: string; email?: string; business?: string; type?: string;
  problem?: string; budget?: string; timeline?: string; details?: string; website?: string;
};

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RequestBody;
    // Quietly accept bot submissions without forwarding them.
    if (clean(body.website, 200)) return NextResponse.json({ ok: true });
    const name = clean(body.name, 100);
    const email = clean(body.email, 254);
    const business = clean(body.business, 120);
    const type = clean(body.type, 100);
    const problem = clean(body.problem, 3000);
    const budget = clean(body.budget, 80);
    const timeline = clean(body.timeline, 80);
    const details = clean(body.details, 2000);

    if (!name || !email || problem.length < 15 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Please check your name, email, and project description." }, { status: 400 });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.SOFTORA_INQUIRY_EMAIL;
    const sender = process.env.SOFTORA_FROM_EMAIL;
    if (!apiKey || !recipient || !sender) {
      return NextResponse.json(
        { error: "The enquiry inbox is being configured. Please try again shortly." },
        { status: 503 }
      );
    }

    const text = [
      "New Softora custom software enquiry",
      "",
      `Name: ${name}`, `Email: ${email}`, `Business: ${business || "Not provided"}`,
      `Software type: ${type}`, `Budget: ${budget}`, `Timeline: ${timeline}`,
      "", "Problem:", problem, "", "Additional details:", details || "None",
    ].join("\n");

    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject: `Softora enquiry: ${name}`,
        text,
      }),
    });
    if (!sent.ok) {
      console.error("Softora enquiry email failed:", await sent.text());
      return NextResponse.json({ error: "We couldn't deliver your request right now. Please try again later." }, { status: 502 });
    }
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request. Please try again." }, { status: 400 });
  }
}
