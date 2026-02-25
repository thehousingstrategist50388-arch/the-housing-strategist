import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { email } = await req.json();

  if (!email || typeof email !== "string") {
    return NextResponse.json({ error: "Invalid email" }, { status: 400 });
  }

  // Temporary stub: returns success for now.
  // Next step: connect Beehiiv or ConvertKit.
  return NextResponse.json({ ok: true });
}