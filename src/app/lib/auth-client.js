// src/app/lib/auth-client.js
export const SESSION_COOKIE = "rentify_session";

// Store a tiny session in a cookie (client-side)
export function setSessionCookie(user) {
  const payload = JSON.stringify({
    id: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
  });
  document.cookie = `${SESSION_COOKIE}=${encodeURIComponent(payload)}; Path=/; SameSite=Lax`;
}

// Clear session cookie (client-side)
export function clearSessionCookieClient() {
  document.cookie = `${SESSION_COOKIE}=; Max-Age=0; Path=/; SameSite=Lax`;
}