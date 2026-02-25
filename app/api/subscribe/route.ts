import { NextResponse } from "next/server";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string" || !isValidEmail(email)) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const apiKey = process.env.BEEHIIV_API_KEY;
    const publicationId = process.env.BEEHIIV_PUBLICATION_ID;
    const doubleOptIn = process.env.BEEHIIV_DOUBLE_OPT_IN ?? "on";

    if (!apiKey || !publicationId) {
      return NextResponse.json(
        { error: "Missing Beehiiv env vars" },
        { status: 500 }
      );
    }

    const url = `https://api.beehiiv.com/v2/publications/${publicationId}/subscriptions`;

    console.log("Beehiiv subscribe:", { email, publicationId, doubleOptIn });

    const beehiivRes = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        reactivate_existing: true,
        send_welcome_email: true,
        utm_source: "website",
        utm_medium: "homepage_form",
        utm_campaign: "newsletter_signup",
        double_opt_in: doubleOptIn,
      }),
    });

    const text = await beehiivRes.text(); // <— read raw text for debugging
    console.log("Beehiiv status:", beehiivRes.status, "body:", text);

    let data: any = null;
    try {
      data = text ? JSON.parse(text) : null;
    } catch {
      data = { raw: text };
    }

    if (!beehiivRes.ok) {
      const message =
        data?.message || data?.error || data?.errors?.[0]?.message || `Beehiiv error (${beehiivRes.status})`;

      return NextResponse.json({ error: message, details: data }, { status: 400 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.log("Subscribe route error:", err);
    return NextResponse.json({ error: "Unexpected error" }, { status: 500 });
  }
}