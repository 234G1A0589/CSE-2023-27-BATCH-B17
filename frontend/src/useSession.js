import { useEffect, useState } from "react";
import { api, clearToken, currentToken, dashboardPath, logout } from "./api";

// Only a successful login or a verified /me response can select a portal.
export default function useSession() {
  const [user, setUser] = useState(null);
  const [restoring, setRestoring] = useState(() => Boolean(currentToken()));
  const [restoreError, setRestoreError] = useState("");
  const [notice, setNotice] = useState("");
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    function expire() {
      setRestoreError("");
      setUser(null);
      setNotice("Your session has ended. Please log in again.");
      setRestoring(false);
    }

    async function verify(initial = false) {
      const token = currentToken();
      if (!token) return;
      try {
        const account = await api("me/", { token, signal });
        if (signal.aborted || currentToken() !== token) return;
        dashboardPath(account.role);
        setRestoreError("");
        setUser(account);
      } catch (error) {
        // Invalid tokens trigger expire(). A network interruption is recoverable.
        if (initial && !signal.aborted && currentToken() === token) {
          setRestoreError(error.message);
        }
      } finally {
        if (initial && !signal.aborted) setRestoring(false);
      }
    }

    function onVisible() {
      if (document.visibilityState === "visible") verify();
    }
    window.addEventListener("codepulse:session-ended", expire);
    document.addEventListener("visibilitychange", onVisible);
    if (currentToken()) verify(true);
    return () => {
      controller.abort();
      window.removeEventListener("codepulse:session-ended", expire);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, []);

  function signIn(account) {
    setNotice("");
    setUser(account);
  }

  async function signOut() {
    if (signingOut) return;
    setSigningOut(true);
    let message = "";
    try {
      await logout();
    } catch (error) {
      if (error.status !== 401) message = "Signed out on this device. We could not confirm server logout.";
    } finally {
      setUser(null);
      setNotice(message);
      setSigningOut(false);
    }
  }

  function forgetSession() {
    clearToken();
    setRestoreError("");
    setUser(null);
  }

  return { user, restoring, restoreError, forgetSession, notice, signIn, signOut, signingOut };
}
