export const CMS_COOKIE_NAME = "cms_session";
const SESSION_VALUE = "authenticated";

function base64UrlEncode(value: Uint8Array) {
  const binary = Array.from(value, (byte) => String.fromCharCode(byte)).join("");
  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function base64UrlDecode(value: string) {
  const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
  const padded = normalized + "=".repeat((4 - (normalized.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

async function importKey(secret: string) {
  return crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function signSessionValue(secret: string) {
  const key = await importKey(secret);
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(SESSION_VALUE)
  );

  return `${SESSION_VALUE}.${base64UrlEncode(new Uint8Array(signature))}`;
}

export async function verifySessionValue(
  cookieValue: string | undefined,
  secret: string
) {
  if (!cookieValue) {
    return false;
  }

  const [value, signature] = cookieValue.split(".");

  if (value !== SESSION_VALUE || !signature) {
    return false;
  }

  const key = await importKey(secret);
  return crypto.subtle.verify(
    "HMAC",
    key,
    base64UrlDecode(signature),
    new TextEncoder().encode(value)
  );
}
