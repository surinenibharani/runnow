import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { loadAdaptiveBriefForUser } from "@/lib/adaptive-brief-for-user";
import {
  isAdaptiveAiConfigured,
  polishAdaptiveBrief,
} from "@/lib/adaptive-ai";
import { getClientIp, rateLimitAsync } from "@/lib/security/rate-limit";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!isAdaptiveAiConfigured()) {
    return NextResponse.json({
      polished: false,
      provider: "none",
      message:
        "AI polish is not configured. Rule-based coaching still applies.",
    });
  }

  const ip = getClientIp(request);
  const limited = await rateLimitAsync(
    `adaptive-polish:${session.user.id}:${ip}`,
    20,
    60 * 60 * 1000
  );
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many requests", retryAfter: limited.retryAfter },
      {
        status: 429,
        headers: { "Retry-After": String(limited.retryAfter) },
      }
    );
  }

  const brief = await loadAdaptiveBriefForUser(session.user.id);
  if (!brief) {
    return NextResponse.json({ error: "User not found" }, { status: 404 });
  }

  const result = await polishAdaptiveBrief(brief);
  return NextResponse.json(result);
}
