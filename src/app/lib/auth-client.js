
export const SESSION_COOKIE = "rentify_session";

export function setSessionCookie(user) {
  const payload = JSON.stringify({
    id: user.id,
    role: user.role,
    name: user.name,
    email: user.email,
  });
  document.cookie = `${SESSION_COOKIE}=${encodeURIComponent(payload)}; Path=/; SameSite=Lax`;
}

export function clearSessionCookieClient() {
  document.cookie = `${SESSION_COOKIE}=; Max-Age=0; Path=/; SameSite=Lax`;
}