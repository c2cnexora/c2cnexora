export type StoredUser = {
  role?: string;
  email?: string;
  user?: { _id?: string };
};

export function getStoredToken() {
  return localStorage.getItem("token");
}

export function getStoredUser(): StoredUser {
  try {
    return JSON.parse(localStorage.getItem("user") || "{}");
  } catch {
    return {};
  }
}

function parseJwtPayload(token: string) {
  try {
    const payload = token.split(".")[1];
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/");
    const padded = normalized.padEnd(Math.ceil(normalized.length / 4) * 4, "=");
    const decoded = atob(padded);
    return JSON.parse(decoded);
  } catch {
    return null;
  }
}

export function isTokenValid() {
  const token = getStoredToken();
  if (!token) return false;

  const payload = parseJwtPayload(token);
  if (!payload || !payload.exp) return true;

  const nowInSeconds = Math.floor(Date.now() / 1000);
  return payload.exp > nowInSeconds;
}

export function isAuthenticated() {
  const valid = isTokenValid();
  if (!valid) clearAuth();
  return valid;
}

export function clearAuth() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");
}
