import { NextRequest, NextResponse } from "next/server";

// In-memory store for leads — suitable for demos and local dev.
// Replace with a real DB (Supabase, MongoDB, etc.) for production.
// Stored as module-level variable; resets on server restart / cold start.
const leads: LeadPayload[] = [];

type LeadPayload = {
  name: string;
  email: string;
  company: string;
  teamSize: string;
  need: string;
  message?: string;
  submittedAt: string;
};

// POST /api/leads — accepts a new lead submission
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Basic server-side validation (mirrors client-side)
    const { name, email, company, teamSize, need } = body;
    if (!name || !email || !company || !teamSize || !need) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Email format guard
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    const lead: LeadPayload = {
      name: String(name).slice(0, 200),
      email: String(email).slice(0, 200),
      company: String(company).slice(0, 200),
      teamSize: String(teamSize).slice(0, 50),
      need: String(need).slice(0, 100),
      message: body.message ? String(body.message).slice(0, 1000) : undefined,
      submittedAt: new Date().toISOString(),
    };

    leads.push(lead);

    // Log for visibility in server console (remove or replace in prod)
    console.log("[Lead Captured]", JSON.stringify(lead, null, 2));

    return NextResponse.json(
      { success: true, message: "Lead received" },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Lead API Error]", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// GET /api/leads — list all captured leads (for admin review; secure in prod)
export async function GET() {
  return NextResponse.json({ leads, count: leads.length });
}
