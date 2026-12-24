import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";

// Health check endpoint for uptime monitoring.
// Hit this with UptimeRobot or similar every 5 minutes.
// Returns 200 if everything is working, 503 if something is down.

export async function GET() {
  const checks: Record<string, { ok: boolean; latency?: number; error?: string }> = {};
  let allHealthy = true;

  // Check 1: Anthropic API — make a minimal request
  try {
    const start = Date.now();
    const anthropic = new Anthropic({
      apiKey: process.env.ANTHROPIC_API_KEY,
    });
    const response = await anthropic.messages.create({
      model: "claude-sonnet-5-6",
      max_tokens: 5,
      messages: [{ role: "user", content: "Reply with OK" }],
    });
    const latency = Date.now() - start;
    const text = response.content.find(c => c.type === "text")?.text || "";
    checks.anthropic = { ok: text.length > 0, latency };
  } catch (error: any) {
    allHealthy = false;
    checks.anthropic = {
      ok: false,
      error: error?.message?.slice(0, 100) || "Anthropic API unreachable",
    };
  }

  // Check 2: Vercel KV (if configured)
  try {
    const start = Date.now();
    const { kv } = require("@vercel/kv");
    await kv.ping();
    checks.kv = { ok: true, latency: Date.now() - start };
  } catch (error: any) {
    // KV is optional — don't fail health check if not configured
    checks.kv = {
      ok: false,
      error: "KV not available (optional)",
    };
  }

  // Check 3: Environment variables present
  const envOk = !!process.env.ANTHROPIC_API_KEY;
  if (!envOk) allHealthy = false;
  checks.env = {
    ok: envOk,
    error: envOk ? undefined : "ANTHROPIC_API_KEY missing",
  };

  return NextResponse.json(
    {
      status: allHealthy ? "healthy" : "degraded",
      timestamp: new Date().toISOString(),
      checks,
    },
    { status: allHealthy ? 200 : 503 }
  );
}
