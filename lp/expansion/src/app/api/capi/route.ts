import { NextRequest, NextResponse } from "next/server";
import { sendToMetaCapi } from "@/lib/metaCapi";

/**
 * Same-origin Conversions API relay for this landing page's own pixel (NEXT_PUBLIC_META_PIXEL_ID +
 * META_CAPI_TOKEN). The browser uses it when NEXT_PUBLIC_CAPI_RELAY_URL=/api/capi; otherwise it posts
 * to the shared fintellect-capi relay, which is tied to the First Home Buyer pixel.
 * Accepts the payload relayConversion() sends. No-op (204) without a token.
 */
export const runtime = "nodejs";

const EVENTS = new Set(["Lead", "QualifiedLead", "Schedule"]);
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.trim().slice(0, max) : "");

/** 04xx xxx xxx / +61 4xx → 614xxxxxxxx (Meta wants digits with country code). */
function toE164(phone: string): string | undefined {
  const d = phone.replace(/\D/g, "");
  if (!d) return undefined;
  if (d.startsWith("61")) return `+${d}`;
  if (d.startsWith("0")) return `+61${d.slice(1)}`;
  return `+${d}`;
}

export async function POST(req: NextRequest) {
  // Only accept events sent from this site's own pages
  const origin = req.headers.get("origin") || req.headers.get("referer") || "";
  try {
    if (new URL(origin).host !== req.headers.get("host")) return NextResponse.json({ ok: false }, { status: 403 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  const raw = await req.text();
  if (raw.length > 20_000) return NextResponse.json({ ok: false }, { status: 413 });
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const eventName = str(body.event_name, 40);
  const eventId = str(body.event_id, 80);
  if (!EVENTS.has(eventName) || !eventId) return NextResponse.json({ ok: false }, { status: 400 });

  if (!process.env.NEXT_PUBLIC_META_PIXEL_ID || !process.env.META_CAPI_TOKEN) return new NextResponse(null, { status: 204 });

  const u = (body.user_data ?? {}) as Record<string, unknown>;
  const custom = body.custom_data && typeof body.custom_data === "object" && !Array.isArray(body.custom_data) ? (body.custom_data as Record<string, unknown>) : undefined;

  await sendToMetaCapi(
    {
      eventName,
      eventId,
      email: str(u.email ?? u.em, 254) || undefined,
      phoneE164: toE164(str(u.phone ?? u.ph, 40)),
      firstName: str(u.first_name ?? u.fn, 60) || undefined,
      lastName: str(u.last_name ?? u.ln, 60) || undefined,
      externalId: str(u.external_id, 80) || undefined,
      attribution: {
        page: str(body.event_source_url, 500),
        ...(str(u.fbp) ? { fbp: str(u.fbp) } : {}),
        ...(str(u.fbc) ? { fbc: str(u.fbc) } : {}),
      },
      customData: custom,
    },
    req,
  );
  return NextResponse.json({ ok: true });
}
