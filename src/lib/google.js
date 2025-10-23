// src/lib/google.js
export function decodeJwt(credential) {
  // credential is a JWT (header.payload.signature). We only need payload.
  const payload = credential.split(".")[1];
  const json = atob(payload.replace(/-/g, "+").replace(/_/g, "/"));
  try {
    return JSON.parse(decodeURIComponent(escape(json)));
  } catch {
    return JSON.parse(json);
  }
}
