import { cn } from "../lib/cn";
import { useState } from "react";
import useAdmin from "../hooks/useAdmin";
import useAdminData from "../hooks/useAdminData";
import { api } from "../lib/api";
import { navigate } from "../lib/navigation";
import Brand from "./Brand";
import WebsiteLink from "./WebsiteLink";
import AdminOverview from "./AdminOverview";
import AdminListings from "./AdminListings";
import AdminUsers from "./AdminUsers";
import AdminEnquiries from "./AdminEnquiries";
import AdminMedia from "./AdminMedia";
import AdminContentEditor, { contentSections } from "./AdminContentEditor";

function AdminLogin() {
  const { authenticated } = useAdmin(),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const data = await api("/admin/auth/login", {
        method: "POST",
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      authenticated(data.user);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div
      className={`admin-access w-[min(430px,_calc(100%_-_36px))] my-[8vh] mx-auto p-[30px] bg-white bg-none border border-solid
border-[#dde9f4] rounded-[16px] shadow-[0_12px_45px_#14436e14] max-[761px]:my-[6vh] max-[761px]:p-[25px]
[&_>_.brand]:mt-0 [&_>_.brand]:mx-auto [&_>_.brand]:mb-[25px] [&_>_.brand]:max-w-full [&_.brand-logo]:w-[240px]
[&_.brand-logo]:max-w-full [&_.brand-logo]:h-auto max-[761px]:[&_.brand-logo]:w-[220px] [&_h1]:text-[27px]
[&_h1]:tracking-[-0.7px] max-[761px]:[&_h1]:text-[25px] [&_>_p]:text-[14px] [&_>_p]:text-[#7b8ea4] [&_>_p]:mt-3
[&_>_.text-link]:mt-[22px] [&_>_.text-link]:text-[13px] [&_.button]:w-full [&_.button]:mt-1.5`}
    >
      <Brand />
      <h1 className={"m-0 font-display tracking-[-0.045em] font-extrabold"}>
        Administrator sign in
      </h1>
      <p className={"m-0 leading-[1.7]"}>
        Sign in with your admin username or email and password.
      </p>
      <form
        className={`stack-form flex flex-col gap-[17px] mt-[22px] max-[721px]:gap-[15px] [&_label]:flex [&_label]:flex-col
[&_label]:gap-[7px] [&_label]:text-[0.875rem] [&_label]:font-[650]
[&_input:not([type='checkbox']):not([type='range'])]:border
[&_input:not([type='checkbox']):not([type='range'])]:border-solid
[&_input:not([type='checkbox']):not([type='range'])]:border-[#d8e2ef]
[&_input:not([type='checkbox']):not([type='range'])]:rounded-[7px]
[&_input:not([type='checkbox']):not([type='range'])]:py-[11px]
[&_input:not([type='checkbox']):not([type='range'])]:px-3
[&_input:not([type='checkbox']):not([type='range'])]:bg-[#fcfdff]
[&_input:not([type='checkbox']):not([type='range'])]:bg-none
[&_input:not([type='checkbox']):not([type='range'])]:min-w-0
[&_input:not([type='checkbox']):not([type='range'])]:text-[#1b3558]
[&_input:not([type='checkbox']):not([type='range'])]:text-[0.875rem]
[&_input:not([type='checkbox']):not([type='range'])]:w-full
max-[721px]:[&_input:not([type='checkbox']):not([type='range'])]:text-[16px] [&_select]:border
[&_select]:border-solid [&_select]:border-[#d8e2ef] [&_select]:rounded-[7px] [&_select]:py-[11px]
[&_select]:px-3 [&_select]:bg-[#fcfdff] [&_select]:bg-none [&_select]:min-w-0 [&_select]:text-[#1b3558]
[&_select]:text-[0.875rem] [&_select]:w-full max-[721px]:[&_select]:text-[16px] [&_textarea]:border
[&_textarea]:border-solid [&_textarea]:border-[#d8e2ef] [&_textarea]:rounded-[7px] [&_textarea]:py-[11px]
[&_textarea]:px-3 [&_textarea]:bg-[#fcfdff] [&_textarea]:bg-none [&_textarea]:min-w-0
[&_textarea]:text-[#1b3558] [&_textarea]:text-[0.875rem] [&_textarea]:w-full [&_textarea]:resize-y
max-[721px]:[&_textarea]:text-[16px] [&_small]:text-[0.75rem] [&_small]:text-[#7b899d] [&_small]:font-normal
[&_.checkbox-label]:flex-row [&_.checkbox-label]:items-start [&_.checkbox-label]:gap-2.5
[&_.checkbox-label]:text-[0.75rem] [&_.checkbox-label]:font-normal [&_.checkbox-label]:text-[#66768d]
[&_.checkbox-label]:leading-[1.6] [&_.facility-choice]:flex [&_.facility-choice]:flex-row
[&_.facility-choice]:items-center [&_.facility-choice]:gap-[7px] [&_.facility-choice]:border
[&_.facility-choice]:border-solid [&_.facility-choice]:border-[#e5ecf4] [&_.facility-choice]:rounded-[7px]
[&_.facility-choice]:min-h-[56px] [&_.facility-choice]:py-[9px] [&_.facility-choice]:px-2
[&_.facility-choice]:bg-white [&_.facility-choice]:bg-none [&_.facility-choice]:text-[11px]
[&_.facility-choice]:font-medium [&_.facility-choice]:leading-[1.5] [&_.facility-choice]:cursor-pointer
max-[721px]:[&_.facility-choice]:gap-1.5 max-[721px]:[&_.facility-choice]:px-[7px]
[&_.advantage-editor-row_select]:py-2.5 [&_.advantage-editor-row_select]:px-2
[&_.advantage-editor-row_select]:text-[12px] max-[721px]:[&_.advantage-editor-row_select]:text-[16px]
[&_.advantage-editor-row_input]:py-2.5 [&_.advantage-editor-row_input]:px-2
[&_.advantage-editor-row_input]:text-[12px] max-[721px]:[&_.advantage-editor-row_input]:text-[16px]`}
        onSubmit={submit}
      >
        <label>
          Admin username or email
          <input
            name="username"
            type="text"
            required
            autoComplete="username"
            className={
              "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
            }
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className={
              "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
            }
          />
        </label>
        {error && (
          <p
            className={
              "m-0 leading-[1.7] form-error text-[#bd3641] bg-[#fff1f2] bg-none border border-solid border-[#ffdfe2] py-2.5 px-3 rounded-[6px] text-[12px]"
            }
            role="alert"
          >
            {error}
          </p>
        )}
        <button
          className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 bg-transparent
bg-[linear-gradient(150deg,_#087df4,_#0056cf_70%,_#00469d)] border border-solid border-transparent
rounded-[9px] text-white text-[14px] font-bold min-h-12 py-[13px] px-[23px] shadow-[0_5px_13px_#075dcb18]
[transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-2px)]
hover:shadow-[0_6px_18px_#075dcb35]`}
          disabled={busy}
        >
          {busy ? "Signing in..." : "Sign in"}
        </button>
      </form>
      <WebsiteLink
        className={
          "inline-flex items-center gap-[9px] text-[14px] font-bold text-brand hover:underline"
        }
      >
        Back to website
      </WebsiteLink>
    </div>
  );
}

function AdminDashboard() {
  const app = useAdmin(),
    { data, error, loading, load, setError } = useAdminData(),
    [busy, setBusy] = useState(false),
    [section, setSection] = useState("Brand & Contact");
  const requested = app.path.split("/")[2] || "overview";
  const tabs = [
    ["overview", "Overview"],
    ["properties", "Properties"],
    ["enquiries", "Enquiries"],
    ["users", "Users"],
    ["content", "Website Content"],
    ["social-links", "Social Links"],
    ["media", "Media Library"],
  ];
  const active = tabs.some(([slug]) => slug === requested)
    ? requested
    : "overview";
  async function changed(message) {
    await Promise.all([load(), app.refreshSite()]);
    window.dispatchEvent(new Event("dealbhaiya-site-updated"));
    window.dispatchEvent(new Event("dealbhaiya-data-updated"));
    if (message) app.notify(message);
  }
  async function run(path, options, message) {
    setBusy(true);
    setError("");
    try {
      await api(path, options);
      await changed(message);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy(false);
    }
  }
  return (
    <div
      className={
        "admin-shell min-h-dvh grid [grid-template-columns:240px_minmax(0,_1fr)] bg-[#f3f7fc] bg-none text-[#17334e] max-[761px]:block max-[1101px]:[grid-template-columns:205px_minmax(0,_1fr)]"
      }
    >
      <aside
        className={`admin-sidebar sticky top-0 h-dvh bg-[#092b47] bg-none text-[#e4eff8] py-[26px] px-4.5 flex flex-col gap-[9px]
overflow-auto max-[761px]:relative max-[761px]:top-auto max-[761px]:h-auto max-[761px]:py-[13px]
min-[761px]:max-[1101px]:py-5 max-[761px]:px-4 min-[761px]:max-[1101px]:px-[13px] max-[761px]:flex-row
max-[761px]:gap-[7px_12px] max-[761px]:overflow-visible max-[761px]:w-full max-[761px]:flex-wrap
max-[761px]:items-center [&_.brand]:w-full [&_.brand]:p-[11px] [&_.brand]:rounded-[10px] [&_.brand]:bg-white
[&_.brand]:bg-none [&_.brand]:justify-center [&_.brand]:mb-[15px] max-[761px]:[&_.brand]:w-[145px]
max-[761px]:[&_.brand]:py-[5px] max-[761px]:[&_.brand]:px-[9px] max-[761px]:[&_.brand]:rounded-[7px]
max-[761px]:[&_.brand]:m-0 [&_.brand-logo]:w-[180px] [&_.brand-logo]:max-w-full [&_.brand-logo]:h-auto
max-[761px]:[&_.brand-logo]:w-[130px] [&_nav]:flex [&_nav]:flex-col [&_nav]:gap-[7px] [&_nav]:mb-6
max-[761px]:[&_nav]:flex-row max-[761px]:[&_nav]:gap-1.5 max-[761px]:[&_nav]:mb-0 max-[761px]:[&_nav]:order-[3]
max-[761px]:[&_nav]:[flex:0_0_100%] max-[761px]:[&_nav]:overflow-auto max-[761px]:[&_nav]:mt-[7px]
max-[761px]:[&_nav]:mx-0 max-[761px]:[&_nav]:pb-0.5 [&_nav_button]:text-[14px] [&_nav_button]:min-h-[46px]
[&_nav_button]:text-left [&_nav_button]:py-3 [&_nav_button]:px-[15px] [&_nav_button]:rounded-[8px]
[&_nav_button]:text-[#bad0e1] [&_nav_button]:font-[550] max-[761px]:[&_nav_button]:text-[11px]
max-[761px]:[&_nav_button]:min-h-[35px] max-[761px]:[&_nav_button]:py-2 max-[761px]:[&_nav_button]:px-[11px]
max-[761px]:[&_nav_button]:whitespace-nowrap [&_nav_button:hover]:bg-[#143c5c] [&_nav_button:hover]:bg-none
[&_nav_button:hover]:text-white [&_nav_button.active]:bg-[#087fd4] [&_nav_button.active]:bg-none
[&_nav_button.active]:text-white [&_nav_button.active]:shadow-[0_4px_15px_#00182b24]
max-[761px]:[&_>_.admin-back]:text-[10px] max-[761px]:[&_>_.admin-back]:py-1 max-[761px]:[&_>_.admin-back]:px-0
max-[761px]:[&_>_.admin-back]:min-h-[25px]`}
      >
        <Brand />
        <span
          className={`admin-label text-[10px] tracking-[0.16em] text-[#7ba1bc] py-2.5 px-[13px] max-[761px]:text-[8px]
max-[761px]:p-0 max-[761px]:ml-auto max-[371px]:hidden`}
        >
          WEBSITE MANAGEMENT
        </span>
        <nav aria-label="Admin sections">
          {tabs.map(([slug, label]) => (
            <button
              key={slug}
              className={cn(
                `m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer text-inherit border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px]`,
                active === slug ? "active" : "",
              )}
              onClick={() => navigate("/admin/" + slug)}
            >
              {label}
            </button>
          ))}
        </nav>
        <WebsiteLink
          className={
            "admin-back text-[13px] text-left py-2.5 px-[13px] text-[#9bb9cf] hover:text-white"
          }
        >
          View website
        </WebsiteLink>
        <WebsiteLink
          className={
            "admin-back text-[13px] text-left py-2.5 px-[13px] text-[#9bb9cf] hover:text-white"
          }
          href="/account"
        >
          My account
        </WebsiteLink>
        <button
          className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] admin-back text-[13px] text-left py-2.5 px-[13px] text-[#9bb9cf]
hover:text-white`}
          onClick={app.logout}
        >
          Logout
        </button>
      </aside>
      <div
        className={`admin-workspace pt-7 px-8 pb-[45px] min-w-0 max-w-[1800px] w-full m-auto max-[761px]:pt-[22px]
min-[761px]:max-[1101px]:py-6 max-[761px]:px-4 min-[761px]:max-[1101px]:px-[22px] max-[761px]:pb-[35px]`}
      >
        <header
          className={`admin-topbar flex items-center justify-between gap-5 mb-7 max-[761px]:items-start max-[761px]:gap-3
max-[761px]:mb-[23px] [&_>_div_>_span]:text-[12px] [&_>_div_>_span]:text-[#8494a6]
max-[761px]:[&_>_div_>_span]:text-[10px] [&_h1]:text-[29px] [&_h1]:tracking-[-0.8px] [&_h1]:mt-1.5
max-[761px]:[&_h1]:text-[24px] [&_>_div:last-child]:flex [&_>_div:last-child]:items-center
[&_>_div:last-child]:gap-4.5 max-[761px]:[&_>_div:last-child]:items-end
max-[761px]:[&_>_div:last-child]:gap-[9px] min-[761px]:max-[1101px]:[&_>_div:last-child]:gap-2.5
max-[761px]:[&_>_div:last-child]:flex-col [&_strong]:text-[13px] [&_strong]:font-[550]
max-[761px]:[&_strong]:text-[11px] min-[761px]:max-[1101px]:[&_strong]:text-[12px]
max-[761px]:[&_strong]:max-w-[130px] max-[761px]:[&_strong]:text-right [&_.button]:min-h-[38px]
max-[761px]:[&_.button]:min-h-8 max-[761px]:[&_.button]:text-[10px] max-[761px]:[&_.button]:py-[7px]
max-[761px]:[&_.button]:px-3`}
        >
          <div>
            <span>{app.site.brand.name} administration</span>
            <h1
              className={"m-0 font-display tracking-[-0.045em] font-extrabold"}
            >
              {tabs.find(([slug]) => slug === active)?.[1] || "Overview"}
            </h1>
          </div>
          <div>
            <strong>{app.user.name}</strong>
            <button
              className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 border border-solid
rounded-[9px] font-bold [transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-2px)]
hover:shadow-[0_6px_18px_#075dcb35] button-outline bg-white bg-none text-brand border-[#c7dbf6] shadow-none
button-small py-[11px] px-4.5 min-h-[42px] text-[13px]`}
              disabled={busy}
              onClick={() => changed("Dashboard refreshed.")}
            >
              Refresh
            </button>
          </div>
        </header>
        {error && (
          <p
            className={
              "m-0 leading-[1.7] form-error text-[#bd3641] bg-[#fff1f2] bg-none border border-solid border-[#ffdfe2] py-2.5 px-3 rounded-[6px] text-[12px]"
            }
            role="alert"
          >
            {error}
          </p>
        )}
        {loading && !data ? (
          <p
            className={
              "m-0 leading-[1.7] admin-empty py-10 px-4.5 text-center text-[#8396ac] text-[14px]"
            }
          >
            Loading dashboard...
          </p>
        ) : !data ? (
          <button
            className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 bg-transparent
bg-[linear-gradient(150deg,_#087df4,_#0056cf_70%,_#00469d)] border border-solid border-transparent
rounded-[9px] text-white text-[14px] font-bold min-h-12 py-[13px] px-[23px] shadow-[0_5px_13px_#075dcb18]
[transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-2px)]
hover:shadow-[0_6px_18px_#075dcb35]`}
            onClick={load}
          >
            Retry
          </button>
        ) : (
          <>
            {active === "overview" && (
              <AdminOverview stats={data.stats} activity={data.activity} />
            )}
            {active === "properties" && (
              <AdminListings
                properties={data.properties}
                run={run}
                busy={busy}
                onChanged={changed}
              />
            )}
            {active === "users" && (
              <AdminUsers
                users={data.users}
                properties={data.properties}
                enquiries={data.enquiries}
                onChanged={changed}
                currentUser={app.user}
                run={run}
                busy={busy}
              />
            )}
            {active === "enquiries" && (
              <AdminEnquiries
                enquiries={data.enquiries}
                run={run}
                busy={busy}
              />
            )}
            {active === "media" && (
              <AdminMedia
                media={data.media}
                run={run}
                busy={busy}
                onChanged={changed}
                notify={app.notify}
              />
            )}
            {(active === "content" || active === "social-links") && (
              <>
                {active === "content" && (
                  <nav
                    className={`admin-content-tabs flex gap-2 overflow-auto [scrollbar-width:thin] mb-4.5 pb-[7px] max-[761px]:gap-1.5
max-[761px]:mb-3 [&_button]:border [&_button]:border-solid [&_button]:border-[#dfe8f3] [&_button]:bg-white
[&_button]:bg-none [&_button]:text-[#5b7690] [&_button]:rounded-[7px] [&_button]:py-2.5 [&_button]:px-3.5
[&_button]:text-[12px] [&_button]:whitespace-nowrap [&_button]:font-[550] max-[761px]:[&_button]:py-2
max-[761px]:[&_button]:px-[11px] max-[761px]:[&_button]:text-[11px] [&_button.active]:bg-[#0b75c7]
[&_button.active]:bg-none [&_button.active]:border-[#0b75c7] [&_button.active]:text-white`}
                    aria-label="Website content sections"
                  >
                    {contentSections.map((name) => (
                      <button
                        key={name}
                        className={cn(
                          `m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer text-inherit border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px]`,
                          section === name ? "active" : "",
                        )}
                        onClick={() => setSection(name)}
                      >
                        {name}
                      </button>
                    ))}
                  </nav>
                )}
                <AdminContentEditor
                  key={data.revision}
                  site={data.site}
                  revision={data.revision}
                  properties={data.properties}
                  section={active === "social-links" ? "Social Links" : section}
                  onSaved={changed}
                />
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function AdminPortal() {
  const { user, authLoading, logout } = useAdmin();
  if (authLoading)
    return (
      <main
        className={`admin-access w-[min(430px,_calc(100%_-_36px))] my-[8vh] mx-auto p-[30px] bg-white bg-none border border-solid
border-[#dde9f4] rounded-[16px] shadow-[0_12px_45px_#14436e14] max-[761px]:my-[6vh] max-[761px]:p-[25px]
[&_>_.brand]:mt-0 [&_>_.brand]:mx-auto [&_>_.brand]:mb-[25px] [&_>_.brand]:max-w-full [&_.brand-logo]:w-[240px]
[&_.brand-logo]:max-w-full [&_.brand-logo]:h-auto max-[761px]:[&_.brand-logo]:w-[220px] [&_h1]:text-[27px]
[&_h1]:tracking-[-0.7px] max-[761px]:[&_h1]:text-[25px] [&_>_p]:text-[14px] [&_>_p]:text-[#7b8ea4] [&_>_p]:mt-3
[&_>_.text-link]:mt-[22px] [&_>_.text-link]:text-[13px] [&_.button]:w-full [&_.button]:mt-1.5`}
      >
        Checking your session...
      </main>
    );
  if (!user) return <AdminLogin />;
  if (user.role !== "admin")
    return (
      <div
        className={`admin-access w-[min(430px,_calc(100%_-_36px))] my-[8vh] mx-auto p-[30px] bg-white bg-none border border-solid
border-[#dde9f4] rounded-[16px] shadow-[0_12px_45px_#14436e14] max-[761px]:my-[6vh] max-[761px]:p-[25px]
[&_>_.brand]:mt-0 [&_>_.brand]:mx-auto [&_>_.brand]:mb-[25px] [&_>_.brand]:max-w-full [&_.brand-logo]:w-[240px]
[&_.brand-logo]:max-w-full [&_.brand-logo]:h-auto max-[761px]:[&_.brand-logo]:w-[220px] [&_h1]:text-[27px]
[&_h1]:tracking-[-0.7px] max-[761px]:[&_h1]:text-[25px] [&_>_p]:text-[14px] [&_>_p]:text-[#7b8ea4] [&_>_p]:mt-3
[&_>_.text-link]:mt-[22px] [&_>_.text-link]:text-[13px] [&_.button]:w-full [&_.button]:mt-1.5`}
      >
        <h1 className={"m-0 font-display tracking-[-0.045em] font-extrabold"}>
          Administrator access required
        </h1>
        <p className={"m-0 leading-[1.7]"}>
          This account can manage its own listings. A site administrator must
          grant access to this panel.
        </p>
        <button
          className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 bg-transparent
bg-[linear-gradient(150deg,_#087df4,_#0056cf_70%,_#00469d)] border border-solid border-transparent
rounded-[9px] text-white text-[14px] font-bold min-h-12 py-[13px] px-[23px] shadow-[0_5px_13px_#075dcb18]
[transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-2px)]
hover:shadow-[0_6px_18px_#075dcb35]`}
          onClick={logout}
        >
          Sign in with an administrator account
        </button>
      </div>
    );
  return <AdminDashboard />;
}
