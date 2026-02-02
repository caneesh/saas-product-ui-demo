import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { v4 as uuidv4 } from "uuid";

const leadPayloadSchema = z.object({
  contact: z.object({
    name: z.string().min(2),
    email: z.string().email(),
    company: z.string().min(2),
  }),
  answers: z.object({
    teamSize: z.string(),
    industry: z.string(),
    monthlyEvents: z.number(),
    features: z.array(z.string()),
    goal: z.string(),
  }),
  recommendation: z
    .object({
      tier: z.string(),
      estimatedPrice: z.number(),
    })
    .nullable(),
  metadata: z
    .object({
      pageUrl: z.string().optional(),
      userAgent: z.string().optional(),
      ts: z.string().optional(),
    })
    .optional(),
});

type LeadPayload = z.infer<typeof leadPayloadSchema>;

async function forwardToCRM(leadId: string, payload: LeadPayload): Promise<boolean> {
  const webhookUrl = process.env.CRM_WEBHOOK_URL;

  if (!webhookUrl) {
    console.info("[Lead API] CRM_WEBHOOK_URL not set, skipping forwarding");
    console.info("[Lead API] Payload:", JSON.stringify({ leadId, ...payload }, null, 2));
    return true;
  }

  const maxRetries = 2;
  let lastError: Error | null = null;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ leadId, ...payload }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        console.info(`[Lead API] Successfully forwarded lead ${leadId} to CRM`);
        return true;
      }

      lastError = new Error(`CRM returned status ${response.status}`);
    } catch (err) {
      lastError = err instanceof Error ? err : new Error("Unknown error");
      console.warn(`[Lead API] Attempt ${attempt + 1} failed:`, lastError.message);
    }

    // Exponential backoff: 100ms, 300ms, 900ms
    if (attempt < maxRetries) {
      const delay = 100 * Math.pow(3, attempt);
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  console.error(`[Lead API] Failed to forward lead ${leadId} after ${maxRetries + 1} attempts`);
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate payload
    const result = leadPayloadSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid payload", details: result.error.flatten() },
        { status: 400 }
      );
    }

    const payload = result.data;
    const leadId = uuidv4();

    // Forward to CRM (non-blocking if it fails)
    const forwarded = await forwardToCRM(leadId, payload);

    if (!forwarded && process.env.CRM_WEBHOOK_URL) {
      // Log error but still return success to user
      console.error(`[Lead API] Warning: Lead ${leadId} not forwarded to CRM`);
    }

    return NextResponse.json({ ok: true, leadId });
  } catch (err) {
    console.error("[Lead API] Error:", err);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
