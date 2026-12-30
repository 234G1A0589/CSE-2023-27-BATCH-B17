import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { api } from "./api";

// Fetch summaries inside the mounted dashboard. Login never waits for this call.
export default function useDashboard() {
  const user = useOutletContext();
  const [summary, setSummary] = useState(null);
  const [error, setError] = useState("");
  const [revision, setRevision] = useState(0);
  const [loading, setLoading] = useState(true);
  const preferenceKey = "codepulse:overview:" + user.role + ":" + user.id;
  const isDemo = user.email === "demo-" + user.role + "@example.test";
  const [sample, changeView] = useState(() => {
    try {
      const view = localStorage.getItem(preferenceKey);
      if (view) return view === "sample";
    } catch { /* The default works without storage. */ }
    return isDemo;
  });

  function setSample(value) {
    changeView(value);
    try {
      localStorage.setItem(preferenceKey, value ? "sample" : "live");
    } catch { /* Keep the view for the current visit. */ }
  }

  function refresh() {
    setError("");
    setLoading(true);
    setRevision(n => n + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    api("dashboard/", { signal })
      .then(data => { if (!signal.aborted) setSummary(data); })
      .catch(err => { if (!signal.aborted) setError(err.message); })
      .finally(() => { if (!signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [revision]);

  return { user, summary, loading, error, refresh, sample, setSample };
}
