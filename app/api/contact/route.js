import { NextResponse } from "next/server";
import { validateContact } from "@/lib/forms";

/**
 * Receives the contact form.
 * TODO: forward to your inbox/CRM (e.g. Resend, Postmark, HubSpot) where marked below.
 */
export async function POST(req) {
  let data;
  try {
    data = await req.json();
    if (!data || typeof data !== "object") throw new Error("not an object"); // e.g. the JSON value null
  } catch {
    return NextResponse.json({ ok: false, error: "Richiesta non valida." }, { status: 400 });
  }
  // honeypot: real people never fill the hidden "company_site" field
  if (data.company_site) return NextResponse.json({ ok: true });

  const errors = validateContact(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  // >>> send it somewhere here, e.g. await resend.emails.send({...})
  console.info("[contact]", { budget: data.budget, name: data.name, email: data.email });

  return NextResponse.json({ ok: true });
}
