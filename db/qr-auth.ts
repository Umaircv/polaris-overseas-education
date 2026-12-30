import { env } from "cloudflare:workers";

const MIN_PASSWORD_LENGTH = 16;

async function digest(value: string) {
  return new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
}

function basicPassword(authorization: string | null) {
  const match = /^Basic ([A-Za-z0-9+/=]+)$/i.exec(authorization ?? "");
  if (!match) return null;
  try {
    const bytes = Uint8Array.from(atob(match[1]), (char) => char.charCodeAt(0));
    const decoded = new TextDecoder().decode(bytes);
    const separator = decoded.indexOf(":");
    return separator < 0 ? null : decoded.slice(separator + 1);
  } catch {
    return null;
  }
}

/**
 * Checks HTTP Basic credentials against the SMART_QR_PASSWORD secret.
 * Any username is accepted. Access stays closed while the secret is missing or short.
 */
export async function isQrAdminRequest(authorization: string | null) {
  const expected = (env as unknown as { SMART_QR_PASSWORD?: string }).SMART_QR_PASSWORD ?? "";
  const provided = basicPassword(authorization);
  if (expected.length < MIN_PASSWORD_LENGTH || provided === null) return false;

  const [a, b] = await Promise.all([digest(expected), digest(provided)]);
  let difference = 0;
  for (let i = 0; i < a.length; i += 1) difference |= a[i] ^ b[i];
  return difference === 0;
}
