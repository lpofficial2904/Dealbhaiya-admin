import { useCallback, useEffect, useState } from "react";
import { api } from "../lib/api";

export default function useAdminData() {
  const [data, setData] = useState(null),
    [error, setError] = useState(""),
    [loading, setLoading] = useState(true);
  const load = useCallback(async () => {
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
  }, []);
  useEffect(() => {
    load();
  }, [load]);
  return { data, error, loading, load, setError };
}
