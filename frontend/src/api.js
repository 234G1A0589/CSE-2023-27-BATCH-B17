const BASE = (import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api").replace(/\/$/, "");
const key = "codepulse.api.token";
export const currentToken = () => sessionStorage.getItem(key);
export const clearToken = () => sessionStorage.removeItem(key);

export function dashboardPath(role) {
  if (!["admin", "faculty", "student"].includes(role)) {
    throw new Error("This account has no supported portal. Contact your administrator.");
  }
  return "/" + role + "/dashboard";
}

// Django REST Framework can return a detail string, a list or field errors.
function errorText(data) {
  if (typeof data === "string") return data;
  if (!data || typeof data !== "object") return "";
  return Object.values(data).map(errorText).filter(Boolean).join(" ");
}

export async function api(path, {
  method = "GET", body, token = currentToken(), signal, timeout = 15000,
} = {}) {
  const deadline = AbortSignal.timeout(timeout);
  let response;
  let data;
  try {
    response = await fetch(BASE + "/" + path.replace(/^\//, ""), {
      method,
      signal: signal ? AbortSignal.any([signal, deadline]) : deadline,
      headers: {
        Accept: "application/json",
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(token && { Authorization: "Token " + token }),
      },
      body: JSON.stringify(body),
    });
    data = response.status === 204 ? null : await response.json();
  } catch (error) {
    if (signal?.aborted) throw error;
    if (deadline.aborted) throw new Error("The request timed out. Please try again.", { cause: error });
    if (response) throw new Error("The server returned an unexpected response. Please try again.", { cause: error });
    throw new Error("Could not reach CodePulse SRIT. Check that the server is running and try again.", { cause: error });
  }

  if (!response.ok) {
    // A late response from a previous session must never sign out the new user.
    if (token && token === currentToken() &&
        (response.status === 401 || (path === "me/" && response.status === 403))) {
      clearToken();
      window.dispatchEvent(new Event("codepulse:session-ended"));
    }
    const error = new Error(errorText(data) || "The request failed. Please try again.");
    error.status = response.status;
    throw error;
  }
  return data;
}

export async function login(email, password, role, signal) {
  const { user, token } = await api("auth/login/", {
    method: "POST",
    body: { email: email.trim(), password, role: role.toLowerCase() },
    token: null,
    signal,
  });
  signal?.throwIfAborted();
  dashboardPath(user?.role);
  if (!token) throw new Error("Sign-in failed. Please try again.");
  sessionStorage.setItem(key, token);
  return user;
}

export function register({ email, password, rollNumber }, signal) {
  return api("auth/register/", {
    method: "POST",
    body: { email: email.trim(), password, roll_number: rollNumber.trim() },
    token: null,
    signal,
  });
}

export async function logout() {
  const token = currentToken();
  try {
    if (token) await api("auth/logout/", { method: "POST", token, timeout: 5000 });
  } finally {
    if (currentToken() === token) clearToken();
  }
}
