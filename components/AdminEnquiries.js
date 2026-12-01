import { useState } from "react";

export default function AdminEnquiries({ enquiries, run, busy }) {
  const [filter, setFilter] = useState("all"),
    [drafts, setDrafts] = useState({});
  const update = (item, key, value) =>
    setDrafts((current) => ({
      ...current,
      [item.id]: {
        status: item.status || "new",
        note: item.adminNote || "",
        ...current[item.id],
        [key]: value,
      },
    }));
  const filtered = [...enquiries]
    .reverse()
    .filter((item) => filter === "all" || (item.status || "new") === filter);
  return (
    <>
      <div
        className={`admin-toolbar flex items-center gap-3 mt-0 mx-0 mb-5 flex-wrap max-[761px]:gap-2.5 [&_>_input]:[flex:1]
[&_>_input]:min-w-[180px] max-[761px]:[&_>_input]:min-w-0 max-[761px]:[&_>_input]:basis-full [&_input]:border
[&_input]:border-solid [&_input]:border-[#d6e3ef] [&_input]:bg-white [&_input]:bg-none [&_input]:rounded-[7px]
[&_input]:py-2.5 [&_input]:px-3 [&_input]:text-[13px] [&_input]:text-[#375774] [&_input]:min-h-[41px]
max-[761px]:[&_input]:text-[16px] [&_select]:border [&_select]:border-solid [&_select]:border-[#d6e3ef]
[&_select]:bg-white [&_select]:bg-none [&_select]:rounded-[7px] [&_select]:py-2.5 [&_select]:px-3
[&_select]:text-[13px] [&_select]:text-[#375774] [&_select]:min-h-[41px] max-[761px]:[&_select]:text-[16px]
[&_>_.button]:ml-auto max-[761px]:[&_.button]:text-[12px]`}
      >
        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          aria-label="Enquiry filter"
          className={
            "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
          }
        >
          <option value="all">All enquiries</option>
          {[
            "new",
            "contacted",
            "closed",
            "spam",
            "requested",
            "confirmed",
            "declined",
            "cancelled",
            "completed",
          ].map((status) => (
            <option key={status}>{status}</option>
          ))}
        </select>
      </div>
      <div
        className={`admin-leads grid gap-[5px] [&_.admin-panel]:p-[22px] max-[761px]:[&_.admin-panel]:py-4.5
max-[761px]:[&_.admin-panel]:px-[15px] [&_.admin-section-heading]:mt-0 [&_.admin-section-heading]:mx-0
[&_.admin-section-heading]:mb-[17px] [&_.admin-section-heading_h3]:text-[17px]
max-[761px]:[&_.admin-section-heading_h3]:text-[16px] [&_.admin-toolbar]:mt-[17px] [&_.admin-toolbar]:mx-0
[&_.admin-toolbar]:mb-0`}
      >
        {filtered.map((item) => {
          const draft = drafts[item.id] || {
            status: item.status || "new",
            note: item.adminNote || "",
          };
          return (
            <article
              className={`admin-panel p-6 border border-solid border-[#e0eaf3] rounded-[12px] bg-white bg-none mb-[22px] min-w-0
max-[761px]:py-5 max-[761px]:px-[17px] [&_h2]:text-[21px] [&_h2]:mb-3.5 [&_h2]:tracking-[-0.4px]
max-[761px]:[&_h2]:text-[19px] [&_>_p]:text-[13px] [&_>_p]:text-[#7b90a6] [&_>_p]:mb-4.5
[&_.admin-lead-message]:text-[#4d6f8c] [&_.admin-lead-message]:text-[13px]
[&_.admin-lead-message]:leading-[1.8] [&_.admin-lead-message]:mt-2.5 [&_.admin-lead-message]:mx-0
[&_.admin-lead-message]:mb-[17px]`}
              key={item.id}
            >
              <div
                className={`admin-section-heading flex items-center justify-between gap-[15px] mt-[22px] mx-0 mb-[17px]
max-[761px]:items-start [&_h3]:text-[18px] [&_h3]:tracking-[-0.3px] max-[761px]:[&_h3]:text-[16px]
max-[761px]:[&_h3]:leading-[1.6] [&_p]:text-[11px] [&_p]:text-[#8b9db0] [&_p]:mt-1.5
max-[761px]:[&_.button]:text-[11px] max-[761px]:[&_.button]:py-2 max-[761px]:[&_.button]:px-[11px]
max-[761px]:[&_.button]:min-h-[35px]`}
              >
                <div>
                  <h3
                    className={
                      "m-0 font-display tracking-[-0.045em] font-[750]"
                    }
                  >
                    {item.propertyTitle}
                  </h3>
                  <p className={"m-0 leading-[1.7]"}>
                    {item.name} ·{" "}
                    {new Date(item.createdAt).toLocaleString("en-IN")}
                  </p>
                </div>
                <span
                  className={
                    "admin-status py-1.5 px-[9px] rounded-[20px] bg-[#e7f4ff] bg-none text-[#147ec3] text-[11px] whitespace-nowrap"
                  }
                >
                  {item.status || "new"}
                </span>
              </div>
              <p className={"m-0 leading-[1.7] admin-lead-message"}>
                {item.message}
              </p>
              {item.senderLabel && (
                <p className="mb-4 text-sm text-[#4d6f8c]">
                  From: {item.senderLabel}
                  <br />
                  Listed by: {item.ownerLabel}
                </p>
              )}
              {item.kind === "visit" && (
                <p className="mb-4 rounded-lg bg-blue-50 p-3 text-sm font-semibold text-[#244d6d]">
                  Site visit: {item.visitDate} · {item.visitSlot} IST
                </p>
              )}
              <div
                className={
                  "admin-contact-links flex flex-wrap gap-[15px] text-[12px] text-[#0078c8] mb-5 max-[761px]:gap-2.5 max-[761px]:[&_a]:[overflow-wrap:anywhere]"
                }
              >
                <a
                  href={"mailto:" + item.email}
                  className={
                    "[-webkit-tap-highlight-color:transparent] [touch-action:manipulation] text-inherit no-underline focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
                  }
                >
                  {item.email}
                </a>
                <a
                  href={"tel:" + item.phone}
                  className={
                    "[-webkit-tap-highlight-color:transparent] [touch-action:manipulation] text-inherit no-underline focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
                  }
                >
                  {item.phone}
                </a>
              </div>
              <label
                className={`admin-field flex flex-col gap-2 text-[12px] font-semibold text-[#496984] min-w-0 [&_input]:border
[&_input]:border-solid [&_input]:border-[#d9e5ef] [&_input]:rounded-[7px] [&_input]:w-full [&_input]:py-[11px]
[&_input]:px-3 [&_input]:bg-[#fcfdff] [&_input]:bg-none [&_input]:text-[14px] [&_input]:text-[#244d6d]
[&_input]:min-w-0 [&_input]:min-h-[42px] max-[761px]:[&_input]:text-[16px] [&_textarea]:border
[&_textarea]:border-solid [&_textarea]:border-[#d9e5ef] [&_textarea]:rounded-[7px] [&_textarea]:w-full
[&_textarea]:py-[11px] [&_textarea]:px-3 [&_textarea]:bg-[#fcfdff] [&_textarea]:bg-none
[&_textarea]:text-[14px] [&_textarea]:text-[#244d6d] [&_textarea]:min-w-0 [&_textarea]:min-h-[100px]
[&_textarea]:resize-y [&_textarea]:leading-[1.7] max-[761px]:[&_textarea]:text-[16px] [&_select]:border
[&_select]:border-solid [&_select]:border-[#d9e5ef] [&_select]:rounded-[7px] [&_select]:w-full
[&_select]:py-[11px] [&_select]:px-3 [&_select]:bg-[#fcfdff] [&_select]:bg-none [&_select]:text-[14px]
[&_select]:text-[#244d6d] [&_select]:min-w-0 [&_select]:min-h-[42px] max-[761px]:[&_select]:text-[16px]
[&_small]:text-[10px] [&_small]:text-[#90a1b2] [&_small]:leading-[1.7] [&_small]:font-normal`}
              >
                Internal note
                <textarea
                  value={draft.note}
                  maxLength={2000}
                  onChange={(e) => update(item, "note", e.target.value)}
                  rows="2"
                  className={
                    "m-0 resize-y [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
                  }
                />
              </label>
              <div
                className={`admin-toolbar flex items-center gap-3 mt-0 mx-0 mb-5 flex-wrap max-[761px]:gap-2.5 [&_>_input]:[flex:1]
[&_>_input]:min-w-[180px] max-[761px]:[&_>_input]:min-w-0 max-[761px]:[&_>_input]:basis-full [&_input]:border
[&_input]:border-solid [&_input]:border-[#d6e3ef] [&_input]:bg-white [&_input]:bg-none [&_input]:rounded-[7px]
[&_input]:py-2.5 [&_input]:px-3 [&_input]:text-[13px] [&_input]:text-[#375774] [&_input]:min-h-[41px]
max-[761px]:[&_input]:text-[16px] [&_select]:border [&_select]:border-solid [&_select]:border-[#d6e3ef]
[&_select]:bg-white [&_select]:bg-none [&_select]:rounded-[7px] [&_select]:py-2.5 [&_select]:px-3
[&_select]:text-[13px] [&_select]:text-[#375774] [&_select]:min-h-[41px] max-[761px]:[&_select]:text-[16px]
[&_>_.button]:ml-auto max-[761px]:[&_.button]:text-[12px]`}
              >
                <select
                  value={draft.status}
                  onChange={(e) => update(item, "status", e.target.value)}
                  aria-label="Update enquiry status"
                  className={
                    "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
                  }
                >
                  {(item.kind === "visit"
                    ? [
                        "requested",
                        "confirmed",
                        "declined",
                        "cancelled",
                        "completed",
                        "spam",
                      ]
                    : ["new", "contacted", "closed", "spam"]
                  ).map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
                <button
                  className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 bg-transparent
bg-[linear-gradient(150deg,_#087df4,_#0056cf_70%,_#00469d)] border border-solid border-transparent
rounded-[9px] text-white font-bold shadow-[0_5px_13px_#075dcb18] [transition:transform_0.2s,_box-shadow_0.2s]
hover:[transform:translateY(-2px)] hover:shadow-[0_6px_18px_#075dcb35] button-small py-[11px] px-4.5
min-h-[42px] text-[13px]`}
                  disabled={busy}
                  onClick={() =>
                    run(
                      "/admin/enquiries/" + item.id,
                      { method: "PATCH", body: JSON.stringify(draft) },
                      "Enquiry updated.",
                    )
                  }
                >
                  Save enquiry
                </button>
              </div>
            </article>
          );
        })}
        {!filtered.length && (
          <p
            className={
              "m-0 leading-[1.7] admin-empty py-10 px-4.5 text-center text-[#8396ac] text-[14px]"
            }
          >
            No matching enquiries.
          </p>
        )}
      </div>
    </>
  );
}
