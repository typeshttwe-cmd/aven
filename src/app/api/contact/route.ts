import { validateContact } from "@/lib/validation";

const MAX_BODY_LENGTH = 20_000;

function asText(value: unknown) {
  return typeof value === "string" ? value : "";
}

export async function POST(request: Request) {
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (!webhookUrl) {
    return Response.json({ error: "not_configured" }, { status: 501 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_LENGTH) {
    return Response.json({ error: "too_large" }, { status: 413 });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  if (asText(body.website)) {
    return Response.json({ error: "rejected" }, { status: 400 });
  }

  const values = {
    name: asText(body.name),
    reply: asText(body.reply),
    message: asText(body.message),
  };
  const errors = validateContact(values);
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "invalid", errors }, { status: 422 });
  }

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(values),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error();
  } catch {
    return Response.json({ error: "delivery_failed" }, { status: 502 });
  }

  return Response.json({ ok: true });
}
