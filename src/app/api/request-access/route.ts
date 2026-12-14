import { type AccessForm, emptyAccessForm, validateAccess } from "@/lib/request-access";

/**
 * Request Access submissions (POST JSON from the home page form).
 * Validates with the same rules as the form. `website` is a hidden honeypot: if it is filled, the
 * request is accepted silently and dropped (bots).
 *
 * TODO (launch blocker): deliver each request to sales@aptli.ai (the live site emails them), e.g. with
 * an email API or the client's CRM. That needs the client's provider and API key. Until then requests are only logged.
 */
export async function POST(request: Request) {
  let body: Partial<AccessForm> & { website?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (body.website) return Response.json({ ok: true });

  const form: AccessForm = { ...emptyAccessForm };
  for (const k of Object.keys(emptyAccessForm) as (keyof AccessForm)[]) {
    const v = body[k];
    form[k] = typeof v === "string" ? v.slice(0, 200).trim() : "";
  }

  const errors = validateAccess(form);
  if (Object.keys(errors).length) return Response.json({ ok: false, errors }, { status: 422 });

  console.info("[request-access] new request", { ...form, receivedAt: new Date().toISOString() });
  return Response.json({ ok: true });
}
