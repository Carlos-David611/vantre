import { NextResponse } from "next/server";
import { validateNewsletter } from "@/lib/forms";

/**
 * Newsletter sign-up.
 * TODO: add the address to your mailing tool (Mailchimp, Brevo, Buttondown…) where marked below.
 */
export async function POST(req) {
  let data;
  try {
    data = await req.json();
    if (!data || typeof data !== "object") throw new Error("not an object"); // e.g. the JSON value null
  } catch {
    return NextResponse.json({ ok: false, error: "Richiesta non valida." }, { status: 400 });
  }
  if (data.company_site) return NextResponse.json({ ok: true });

  const errors = validateNewsletter(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  // >>> subscribe the address here
  // then remove `demo`: it makes the form say that nothing was sent

  return NextResponse.json({ ok: true, demo: true });
}
