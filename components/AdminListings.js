import { useState } from "react";
import PropertyForm from "./PropertyForm";
import Modal from "./Modal";
import { money } from "../lib/money";
import SiteLink from "./WebsiteLink";

export default function AdminListings({ properties, run, busy, onChanged }) {
  const [search, setSearch] = useState(""),
    [status, setStatus] = useState("all"),
    [editing, setEditing] = useState(null),
    [deleting, setDeleting] = useState(null),
    [lastSaved, setLastSaved] = useState(null);
  const filtered = properties.filter(
    (p) =>
      (status === "all" || (p.publicationStatus || "published") === status) &&
      (p.title + " " + p.locality + " " + p.city)
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      {lastSaved &&
        properties.some(
          (property) =>
            property.id === lastSaved.id &&
            property.publicationStatus === "published",
        ) && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-navy">
            <span>
              <strong>{lastSaved.title}</strong> is published.
            </span>
            <SiteLink
              href={`/property/${encodeURIComponent(lastSaved.id)}`}
              className="font-semibold text-brand hover:underline"
            >
              View public property page
            </SiteLink>
          </div>
        )}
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
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search title, locality or city"
          aria-label="Search admin listings"
          className={
            "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
          }
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Publication status"
          className={
            "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
          }
        >
          <option value="all">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft / Pending</option>
          <option value="archived">Archived</option>
        </select>
        <button
          className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 bg-transparent
bg-[linear-gradient(150deg,_#087df4,_#0056cf_70%,_#00469d)] border border-solid border-transparent
rounded-[9px] text-white font-bold shadow-[0_5px_13px_#075dcb18] [transition:transform_0.2s,_box-shadow_0.2s]
hover:[transform:translateY(-2px)] hover:shadow-[0_6px_18px_#075dcb35] button-small py-[11px] px-4.5
min-h-[42px] text-[13px]`}
          onClick={() => setEditing({})}
        >
          Add property
        </button>
      </div>
      <div
        className={
          "admin-table-wrap w-full overflow-auto bg-white bg-none border border-solid border-[#e0eaf4] rounded-[12px]"
        }
      >
        <table
          className={`[text-indent:0] admin-table [&_select]:border [&_select]:border-solid [&_select]:border-[#d6e3ef]
[&_select]:bg-white [&_select]:bg-none [&_select]:rounded-[7px] [&_select]:py-2.5 [&_select]:px-3
[&_select]:text-[13px] [&_select]:text-[#375774] [&_select]:min-h-[41px] border-collapse w-full min-w-[720px]
text-left text-[13px] max-[761px]:min-w-[690px] [&_th]:bg-[#f7faff] [&_th]:bg-none [&_th]:text-[#69829c]
[&_th]:text-[11px] [&_th]:font-[650] [&_th]:p-[15px] [&_th]:uppercase [&_th]:tracking-[0.04em]
[&_th]:whitespace-nowrap max-[761px]:[&_th]:text-[10px] max-[761px]:[&_th]:p-[13px] [&_td]:py-4
[&_td]:px-[15px] [&_td]:border-t [&_td]:border-solid [&_td]:border-t-[#eaf0f7] [&_td]:align-middle
max-[761px]:[&_td]:py-3.5 max-[761px]:[&_td]:px-[13px] [&_td_>_strong]:text-[13px] [&_td_>_strong]:font-[650]
[&_td_>_small]:block [&_td_>_small]:text-[#8296ae] [&_td_>_small]:text-[11px] [&_td_>_small]:mt-[5px]
[&_input[type='checkbox']]:w-4.5 [&_input[type='checkbox']]:h-4.5 [&_input[type='checkbox']]:accent-[#007bd4]`}
        >
          <thead>
            <tr>
              <th>Property</th>
              <th>Price</th>
              <th>Visibility</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => (
              <tr key={p.id}>
                <td>
                  <div
                    className={`admin-property-cell flex gap-3 items-center min-w-[240px] max-w-[350px] [&_img]:w-[65px] [&_img]:h-[53px]
[&_img]:object-cover [&_img]:rounded-[6px] [&_img]:shrink-0 [&_strong]:text-[13px] [&_strong]:font-[650]
[&_strong]:block [&_small]:text-[11px] [&_small]:text-[#7e96ad] [&_small]:leading-[1.6] [&_small]:block
[&_small]:mt-[5px]`}
                  >
                    <img src={p.image} alt="" className={"max-w-full block"} />
                    <div>
                      <strong>{p.title}</strong>
                      <small>
                        {p.locality}, {p.city}
                        {p.sample ? " · Sample listing" : ""}
                      </small>
                    </div>
                  </div>
                </td>
                <td>{money(p.price, p.purpose === "rent")}</td>
                <td>
                  <select
                    value={p.publicationStatus || "published"}
                    disabled={busy}
                    onChange={(e) =>
                      run(
                        "/admin/properties/" + p.id,
                        {
                          method: "PATCH",
                          body: JSON.stringify({
                            publicationStatus: e.target.value,
                          }),
                        },
                        "Property visibility updated.",
                      )
                    }
                    aria-label={"Visibility of " + p.title}
                    className={
                      "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
                    }
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft / Pending</option>
                    <option value="archived">Archived</option>
                  </select>
                </td>
                <td>
                  <input
                    type="checkbox"
                    checked={Boolean(p.isFeatured)}
                    disabled={busy}
                    onChange={(e) =>
                      run(
                        "/admin/properties/" + p.id,
                        {
                          method: "PATCH",
                          body: JSON.stringify({
                            isFeatured: e.target.checked,
                          }),
                        },
                        "Featured property selection updated.",
                      )
                    }
                    aria-label={"Feature " + p.title}
                    className={
                      "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
                    }
                  />
                </td>
                <td>
                  <div
                    className={
                      "admin-table-actions flex gap-3 items-center flex-wrap [&_.text-link]:text-[12px] [&_.delete-button]:text-[12px]"
                    }
                  >
                    <button
                      className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] inline-flex items-center gap-[9px] text-[14px] font-bold text-brand
hover:underline`}
                      onClick={() => setEditing(p)}
                    >
                      Edit
                    </button>
                    {(p.publicationStatus || "published") === "published" && (
                      <SiteLink
                        className={
                          "inline-flex items-center gap-[9px] text-[14px] font-bold text-brand hover:underline"
                        }
                        href={"/property/" + p.id}
                      >
                        View
                      </SiteLink>
                    )}
                    <button
                      className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] delete-button text-[12px] text-[#be4852]`}
                      onClick={() => setDeleting(p)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && (
          <p
            className={
              "m-0 leading-[1.7] admin-empty py-10 px-4.5 text-center text-[#8396ac] text-[14px]"
            }
          >
            No matching properties.
          </p>
        )}
      </div>
      {editing && (
        <Modal
          title={editing.id ? "Edit property" : "Add property"}
          wide
          onClose={() => setEditing(null)}
        >
          <PropertyForm
            existing={editing.id ? editing : undefined}
            onSuccess={async (property) => {
              setEditing(null);
              setLastSaved(
                property.publicationStatus === "published" ? property : null,
              );
              await onChanged("Property saved.");
            }}
          />
        </Modal>
      )}
      {deleting && (
        <Modal title="Delete property?" onClose={() => setDeleting(null)}>
          <p className={"m-0 leading-[1.7]"}>
            This removes {deleting.title} and its website banner links. Existing
            enquiry records stay in the dashboard.
          </p>
          <div
            className={
              "admin-confirm flex justify-end gap-3 mt-[25px] max-[761px]:flex-wrap"
            }
          >
            <button
              className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 border border-solid
rounded-[9px] text-[14px] font-bold min-h-12 py-[13px] px-[23px] [transition:transform_0.2s,_box-shadow_0.2s]
hover:[transform:translateY(-2px)] hover:shadow-[0_6px_18px_#075dcb35] button-outline bg-white bg-none
text-brand border-[#c7dbf6] shadow-none`}
              onClick={() => setDeleting(null)}
            >
              Cancel
            </button>
            <button
              className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 border border-solid
rounded-[9px] text-white text-[14px] font-bold min-h-12 py-[13px] px-[23px] shadow-[0_5px_13px_#075dcb18]
[transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-2px)]
hover:shadow-[0_6px_18px_#075dcb35] admin-danger bg-[#bd3d4d] bg-none border-[#bd3d4d]`}
              disabled={busy}
              onClick={async () => {
                const ok = await run(
                  "/admin/properties/" + deleting.id,
                  { method: "DELETE" },
                  "Property deleted.",
                );
                if (ok) setDeleting(null);
              }}
            >
              Delete property
            </button>
          </div>
        </Modal>
      )}
    </>
  );
}
