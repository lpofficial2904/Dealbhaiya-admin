"use client";

import { createContext, useCallback, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { api } from "../lib/api";
import { registerNavigation } from "../lib/navigation";

export const AdminContext = createContext(null);

export default function AdminProvider({ initialSite, websiteUrl, children }) {
  const router = useRouter();
  const path = usePathname();
  const [site, setSite] = useState(initialSite);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [toast, notify] = useState("");
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const refreshSite = useCallback(async () => {
    try {
      const result = await api("/site");
      setSite(result.site);
    } catch (failure) {
      notify(failure.message);
    }
  }, []);

  useEffect(() => registerNavigation((url) => router.push(url)), [router]);
  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const siteRequest =
      initialSite && retryCount === 0
        ? Promise.resolve(initialSite)
        : api("/site", options).then((result) => result.site);

    Promise.all([siteRequest, api("/admin/auth/me", options)])
      .then(([loadedSite, session]) => {
        if (controller.signal.aborted) return;
        setSite(loadedSite);
        setUser(session.user);
        setError("");
      })
      .catch((failure) => {
        if (!controller.signal.aborted) setError(failure.message);
      })
      .finally(() => {
        if (!controller.signal.aborted) setAuthLoading(false);
      });

    return () => controller.abort();
  }, [initialSite, retryCount]);
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => notify(""), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  async function logout() {
    try {
      await api("/admin/auth/logout", { method: "POST" });
      setUser(null);
      router.push("/admin");
    } catch (failure) {
      notify(failure.message);
    }
  }

  function retry() {
    setError("");
    setAuthLoading(true);
    setRetryCount((count) => count + 1);
  }

  const value = {
    user,
    authLoading,
    site,
    path,
    websiteUrl,
    notify,
    refreshSite,
    logout,
    authenticated: setUser,
  };
  return (
    <AdminContext.Provider value={value}>
      {site && !error ? (
        children
      ) : (
        <main
          className={`admin-access w-[min(430px,_calc(100%_-_36px))] my-[8vh] mx-auto p-[30px] bg-white bg-none border border-solid
border-[#dde9f4] rounded-[16px] shadow-[0_12px_45px_#14436e14] max-[761px]:my-[6vh] max-[761px]:p-[25px]
[&_>_.brand]:mt-0 [&_>_.brand]:mx-auto [&_>_.brand]:mb-[25px] [&_>_.brand]:max-w-full [&_.brand-logo]:w-[240px]
[&_.brand-logo]:max-w-full [&_.brand-logo]:h-auto max-[761px]:[&_.brand-logo]:w-[220px] [&_h1]:text-[27px]
[&_h1]:tracking-[-0.7px] max-[761px]:[&_h1]:text-[25px] [&_>_p]:text-[14px] [&_>_p]:text-[#7b8ea4] [&_>_p]:mt-3
[&_>_.text-link]:mt-[22px] [&_>_.text-link]:text-[13px] [&_.button]:w-full [&_.button]:mt-1.5`}
        >
          <h1 className={"m-0 font-display tracking-[-0.045em] font-extrabold"}>
            {error
              ? "Unable to load administration"
              : "Loading administration..."}
          </h1>
          {error && (
            <>
              <p className={"m-0 leading-[1.7]"} role="alert">
                {error}
              </p>
              <button
                className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 bg-transparent
bg-[linear-gradient(150deg,_#087df4,_#0056cf_70%,_#00469d)] border border-solid border-transparent
rounded-[9px] text-white text-[14px] font-bold min-h-12 py-[13px] px-[23px] shadow-[0_5px_13px_#075dcb18]
[transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-2px)]
hover:shadow-[0_6px_18px_#075dcb35]`}
                onClick={retry}
              >
                Try again
              </button>
            </>
          )}
        </main>
      )}
      {toast && (
        <div
          className={`toast fixed bottom-[27px] left-[50%] [transform:translateX(-50%)] bg-[#103864] bg-none text-white
shadow-[0_8px_30px_#002c4433] py-3.5 px-[22px] rounded-[10px] text-[13px] z-[150] max-w-[calc(100%_-_36px)]
text-center max-[721px]:bottom-[calc(82px_+_env(safe-area-inset-bottom,_0px))] max-[721px]:py-[13px]
max-[721px]:px-4.5 max-[721px]:text-[12px]`}
          role="status"
        >
          {toast}
        </div>
      )}
    </AdminContext.Provider>
  );
}
