type ContactKind = "studio" | "billing" | "partnership";
type ContactFields = Record<string, string>;

const contactRoutes: Record<
  ContactKind,
  {
    recipient: string;
    subject: string;
    fields: { key: string; label: string; required?: boolean; maxLength?: number }[];
  }
> = {
  studio: {
    recipient: "studio@zestai.in",
    subject: "Creative audit request",
    fields: [
      { key: "name", label: "Name", required: true, maxLength: 120 },
      { key: "email", label: "Work email", required: true, maxLength: 320 },
      { key: "brand", label: "Brand or company", required: true, maxLength: 180 },
      { key: "website", label: "Website", maxLength: 500 },
      { key: "budget", label: "Monthly advertising budget", required: true, maxLength: 100 },
      { key: "volume", label: "Desired monthly video volume", required: true, maxLength: 100 },
      { key: "challenge", label: "Current advertising challenge", required: true, maxLength: 1500 },
      { key: "requirements", label: "Creative requirements", required: true, maxLength: 4000 },
    ],
  },
  billing: {
    recipient: "billing@zestai.in",
    subject: "Billing inquiry",
    fields: [
      { key: "name", label: "Name", required: true, maxLength: 120 },
      { key: "email", label: "Work email", required: true, maxLength: 320 },
      { key: "company", label: "Brand or company", required: true, maxLength: 180 },
      { key: "reference", label: "Invoice or project reference", maxLength: 180 },
      { key: "topic", label: "Billing topic", required: true, maxLength: 120 },
      { key: "message", label: "Message", required: true, maxLength: 4000 },
    ],
  },
  partnership: {
    recipient: "partnerships@zestai.in",
    subject: "Partnership inquiry",
    fields: [
      { key: "name", label: "Name", required: true, maxLength: 120 },
      { key: "email", label: "Work email", required: true, maxLength: 320 },
      { key: "organization", label: "Organization", required: true, maxLength: 180 },
      { key: "website", label: "Website", maxLength: 500 },
      { key: "partnershipType", label: "Partnership type", required: true, maxLength: 150 },
      { key: "message", label: "Opportunity details", required: true, maxLength: 4000 },
    ],
  },
};

function json(body: Record<string, unknown>, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = (request.headers.get("x-forwarded-host") ?? request.headers.get("host"))?.split(",", 1)[0].trim();

  if (!origin || !host) return json({ error: "This request could not be verified. Reload the page and try again." }, 403);

  try {
    if (new URL(origin).host !== host) {
      return json({ error: "This request could not be verified. Reload the page and try again." }, 403);
    }
  } catch {
    return json({ error: "This request could not be verified. Reload the page and try again." }, 403);
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ error: "Send the form again from the website." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 16_384) return json({ error: "Your message is too long. Please shorten it and try again." }, 413);

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: "The form could not be read. Please try again." }, 400);
  }

  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json({ error: "The form could not be read. Please try again." }, 400);
  }

  const payload = body as { kind?: unknown; fields?: unknown };
  if (typeof payload.kind !== "string" || !Object.prototype.hasOwnProperty.call(contactRoutes, payload.kind)) {
    return json({ error: "Choose one of the listed inquiry types and try again." }, 400);
  }
  if (!payload.fields || typeof payload.fields !== "object" || Array.isArray(payload.fields)) {
    return json({ error: "The form could not be read. Please try again." }, 400);
  }

  const kind = payload.kind as ContactKind;
  const route = contactRoutes[kind];
  const rawFields = payload.fields as Record<string, unknown>;

  if (typeof rawFields.website_confirm === "string" && rawFields.website_confirm.trim()) {
    return json({ success: true });
  }

  const fields: ContactFields = {};
  for (const field of route.fields) {
    const value = rawFields[field.key];
    if (typeof value !== "undefined" && typeof value !== "string") {
      return json({ error: "One of the form fields is invalid. Please review it and try again." }, 400);
    }

    const normalized = typeof value === "string" ? value.trim() : "";
    if (normalized.length > (field.maxLength ?? 4000)) {
      return json({ error: `${field.label} is too long. Please shorten it and try again.` }, 400);
    }
    if (field.required && !normalized) {
      return json({ error: `Please complete the ${field.label.toLowerCase()} field.` }, 400);
    }
    fields[field.key] = normalized;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email ?? "")) {
    return json({ error: "Enter a valid email address so the team can reply." }, 400);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const sender = process.env.CONTACT_FROM_EMAIL || "Creative Growth Studio <forms@send.zestai.in>";
  const subjectContext = (fields.brand || fields.company || fields.organization || fields.name || "New request")
    .replace(/[\r\n]+/g, " ")
    .slice(0, 120);
  const subject = `${route.subject} — ${subjectContext}`;
  const text = route.fields
    .map((field) => `${field.label}: ${fields[field.key] || "Not provided"}`)
    .join("\n");

  let delivery: Response;
  try {
    if (apiKey) {
      delivery = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: sender,
          to: [route.recipient],
          reply_to: fields.email,
          subject,
          text,
        }),
        signal: AbortSignal.timeout(10_000),
      });
    } else {
      const formFields = Object.fromEntries(route.fields.map((field) => [field.label, fields[field.key] || "Not provided"]));
      delivery = await fetch(`https://formsubmit.co/ajax/${route.recipient}`, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
          Origin: origin,
          Referer: `${origin}/`,
        },
        body: JSON.stringify({
          ...formFields,
          email: fields.email,
          _replyto: fields.email,
          _subject: subject,
          _template: "table",
        }),
        signal: AbortSignal.timeout(10_000),
      });
    }
  } catch {
    console.error(`[contact] ${kind} delivery request failed through ${apiKey ? "Resend" : "FormSubmit"}`);
    return json({ error: "We couldn't send your request right now. Please try again shortly." }, 502);
  }

  if (!delivery.ok) {
    console.error(`[contact] ${kind} delivery provider returned HTTP ${delivery.status}`);
    return json({ error: "We couldn't send your request right now. Please try again shortly." }, 502);
  }

  if (!apiKey) {
    try {
      const result = JSON.parse(await delivery.text()) as { success?: unknown };
      if (result.success === false || result.success === "false") {
        console.error(`[contact] ${kind} delivery provider returned an unsuccessful response`);
        return json({ error: "We couldn't send your request right now. Please try again shortly." }, 502);
      }
    } catch {
      console.error(`[contact] ${kind} delivery provider returned a non-JSON response`);
      return json({ error: "We couldn't send your request right now. Please try again shortly." }, 502);
    }
  }

  return json({ success: true });
}
