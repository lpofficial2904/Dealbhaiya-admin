import { useCallback, useEffect, useRef, useState } from "react";
import { api } from "../lib/api";

export default function useAdminData() {
  const pending = useRef(null);
  const [data, setData] = useState(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
    // Serialize snapshots so a slower, older refresh cannot overwrite newer activity.
    const request = (pending.current || Promise.resolve()).then(async () => {
      setError("");
      try {
        const [overview, listings, accounts, leads, content, media] =
          await Promise.all(
            [
              "/admin/overview",
              "/admin/properties",
              "/admin/users",
              "/admin/enquiries",
              "/admin/site",
              "/admin/media",
            ].map((path) => api(path)),
          );
        setData({
          ...overview,
          ...listings,
          ...accounts,
          ...leads,
          ...content,
          ...media,
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    });
    pending.current = request;
    await request;
    if (pending.current === request) pending.current = null;
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  useEffect(() => {
    let stream;
    let timer;
    const update = () => {
      if (document.hidden) return;
      clearTimeout(timer);
      timer = setTimeout(load, 150);
    };
    const visibility = () => {
      if (document.hidden) {
        stream?.close();
        stream = undefined;
      } else {
        if (!stream && window.EventSource) {
          stream = new EventSource("/api/admin/events");
          stream.addEventListener("update", update);
        }
        update();
      }
    };
    visibility();
    const fallback = setInterval(update, 30000);
    document.addEventListener("visibilitychange", visibility);
    window.addEventListener("focus", update);
    return () => {
      clearTimeout(timer);
      clearInterval(fallback);
      stream?.close();
      document.removeEventListener("visibilitychange", visibility);
      window.removeEventListener("focus", update);
    };
  }, [load]);
  return { data, error, loading, load, setError };
}
