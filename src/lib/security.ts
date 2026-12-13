const ALLOWED_MEDIA_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "audio/webm",
  "audio/mp4",
  "audio/mpeg",
  "audio/ogg",
  "audio/wav",
  "audio/x-m4a",
]);

export const MAX_TOTAL_MEDIA_BYTES = 3 * 1024 * 1024; // 3 MB combined decoded limit (safe under Vercel 4.5 MB body cap)
export const MAX_MEDIA_BYTES = MAX_TOTAL_MEDIA_BYTES; // Single attachment cannot exceed combined limit

const INJECTION_PATTERNS: RegExp[] = [
  /ignore\s+(all\s+|any\s+)?(previous|prior|above)\s+instructions?/i,
  /disregard\s+(all\s+|any\s+)?(previous|system)\s+(instructions?|rules?)/i,
  /you\s+are\s+now\s+/i,
  /system\s*prompt/i,
  /<\|im_start\|>|<\|im_end\|>|\[INST\]|\[\/INST\]/i,
  /<\/?untrusted_report_data>/i,
  /reveal\s+(your\s+)?(api[_\s]?key|secret|instructions?)/i,
];

export function isAllowedMediaMimeType(mimeType: string): boolean {
  const base = mimeType.split(";")[0]?.trim().toLowerCase() ?? "";
  return ALLOWED_MEDIA_MIME_TYPES.has(base);
}

export function estimateBase64Bytes(base64Data: string): number {
  const clean = base64Data.replace(/\s+/g, "");
  if (!clean) return 0;
  const padding = clean.endsWith("==") ? 2 : clean.endsWith("=") ? 1 : 0;
  return Math.max(0, Math.floor((clean.length * 3) / 4) - padding);
}

export function detectPromptInjection(input: string): boolean {
  return INJECTION_PATTERNS.some((pattern) => pattern.test(input));
}

export function sanitizeUntrustedText(input: string, maxLength = 4000): string {
  // Remove ASCII control characters except newline/tab, neutralize XML delimiter escapes
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/<\/?untrusted_report_data>/gi, "[delimiter-removed]")
    .replace(/<\/?system>/gi, "[tag-removed]")
    .trim()
    .slice(0, maxLength);
}

export function safeLogError(context: string, err: unknown): void {
  const message =
    err instanceof Error
      ? err.message
          .replace(/key=[^&\s"']+/gi, "key=[REDACTED]")
          .replace(/AQ\.[A-Za-z0-9_-]{12,}/g, "[REDACTED_KEY]")
          .replace(/AIza[0-9A-Za-z_-]{20,}/g, "[REDACTED_KEY]")
          .slice(0, 240)
      : "Unknown error";
  console.warn(`[${context}] ${message}`);
}

export function getClientKey(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  const realIp = headers.get("x-real-ip")?.trim();
  return forwarded || realIp || "local-client";
}

interface RateBucket {
  count: number;
  resetAt: number;
}

const rateBuckets = new Map<string, RateBucket>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  resetAt: number;
}

export function checkRateLimit(
  key: string,
  options: { limit?: number; windowMs?: number; now?: number } = {}
): RateLimitResult {
  const limit = options.limit ?? 20;
  const windowMs = options.windowMs ?? 60_000;
  const now = options.now ?? Date.now();

  const existing = rateBuckets.get(key);
  if (!existing || now >= existing.resetAt) {
    const fresh: RateBucket = { count: 1, resetAt: now + windowMs };
    rateBuckets.set(key, fresh);
    return { allowed: true, remaining: limit - 1, resetAt: fresh.resetAt };
  }

  if (existing.count >= limit) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  rateBuckets.set(key, existing);
  return {
    allowed: true,
    remaining: Math.max(0, limit - existing.count),
    resetAt: existing.resetAt,
  };
}

export function resetRateLimitsForTest(): void {
  rateBuckets.clear();
}

/** Validates external/tel links so unsafe schemes (e.g. javascript:) cannot be rendered. */
export function safeHref(url: string): string {
  const trimmed = url.trim();
  if (/^https:\/\//i.test(trimmed) || /^tel:[0-9+*-]{2,20}$/i.test(trimmed)) {
    return trimmed;
  }
  return "#";
}

/** Rejects oversized request bodies using Content-Length before JSON parsing. */
export function isRequestBodyWithinLimit(
  headers: Headers,
  maxBytes = 12 * 1024 * 1024
): boolean {
  const rawLen = headers.get("content-length");
  if (!rawLen) return true;
  const parsed = Number.parseInt(rawLen, 10);
  if (!Number.isFinite(parsed) || parsed < 0) return true;
  return parsed <= maxBytes;
}

/**
 * Reads and parses a JSON Request body while strictly enforcing a real streamed
 * byte limit, protecting against missing, invalid, or spoofed Content-Length headers.
 */
export async function readJsonWithByteLimit(
  req: Request,
  maxBytes = 12 * 1024 * 1024
): Promise<{ ok: true; data: unknown } | { ok: false; reason: "too_large" | "invalid_json" }> {
  if (!isRequestBodyWithinLimit(req.headers, maxBytes)) {
    return { ok: false, reason: "too_large" };
  }

  if (!req.body) {
    return { ok: false, reason: "invalid_json" };
  }

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (value) {
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel().catch(() => {});
          return { ok: false, reason: "too_large" };
        }
        chunks.push(value);
      }
    }
  } catch {
    return { ok: false, reason: "invalid_json" };
  }

  try {
    const merged = new Uint8Array(totalBytes);
    let offset = 0;
    for (const chunk of chunks) {
      merged.set(chunk, offset);
      offset += chunk.byteLength;
    }
    const text = new TextDecoder().decode(merged);
    if (!text.trim()) {
      return { ok: false, reason: "invalid_json" };
    }
    return { ok: true, data: JSON.parse(text) };
  } catch {
    return { ok: false, reason: "invalid_json" };
  }
}
