import { useState } from "react";
import AdminListings from "./AdminListings";
import AdminEnquiries from "./AdminEnquiries";

export const accountLabels = {
  buyer: "Buyer",
  owner: "Owner",
  "dealer-builder": "Dealer / Builder",
};
const date = (value) =>
  value ? new Date(value).toLocaleString("en-IN") : "Not recorded";

export default function AdminUserActivity({
  user,
  users,
  properties,
  enquiries,
  run,
  busy,
  onChanged,
  onClose,
}) {
  const [tab, setTab] = useState("properties");
  const listings = properties.filter((entry) => entry.ownerId === user.id);
  const received = enquiries.filter((entry) => entry.ownerId === user.id);
  const sent = enquiries.filter((entry) => entry.senderId === user.id);
  const contacts = [
    ...new Set(
      [
        ...listings.map((entry) => entry.listingContact?.phone),
        ...sent.map((entry) => entry.phone),
      ].filter(Boolean),
    ),
  ];
  const named = (entry) => {
    const sender = users.find((account) => account.id === entry.senderId);
    const owner = users.find((account) => account.id === entry.ownerId);
    return {
      ...entry,
      senderLabel: `${sender?.name || entry.name} (${accountLabels[sender?.accountType] || "Account type not selected"})`,
      ownerLabel: owner?.name || "Account unavailable",
    };
  };
  return (
    <section
      className="mt-6 rounded-xl border border-[#e0eaf4] bg-white p-5 sm:p-6"
      aria-label={`Activity for ${user.name}`}
    >
      <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="m-0 text-xl font-bold">{user.name}</h2>
          <p className="mt-1 text-sm text-[#58728b]">
            {accountLabels[user.accountType] ||
              (user.role === "admin"
                ? "Administrator"
                : "Account type not selected")}{" "}
            · {user.email}
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-lg border border-[#d6e3ef] px-4 py-2 text-sm"
        >
          Close details
        </button>
      </div>
      <dl className="mb-5 grid gap-4 text-sm sm:grid-cols-2 xl:grid-cols-4 [&_dt]:text-[#69829c] [&_dd]:mt-1 [&_dd]:break-words [&_dd]:font-semibold">
        <div>
          <dt>Account ID</dt>
          <dd>{user.id}</dd>
        </div>
        <div>
          <dt>Joined</dt>
          <dd>{date(user.createdAt)}</dd>
        </div>
        <div>
          <dt>Last login</dt>
          <dd>{date(user.lastLoginAt)}</dd>
        </div>
        <div>
          <dt>Phone numbers provided in listings / enquiries</dt>
          <dd>{contacts.join(", ") || "Not provided"}</dd>
        </div>
      </dl>
      <div className="mb-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          ["Total listings", user.propertyCount],
          ["Visible listings", user.publishedCount],
          ["Draft listings", user.draftCount],
          ["Archived listings", user.archivedCount],
          ["Queries sent", user.enquiriesSent],
          ["Queries received", user.enquiriesReceived],
          ["Leads received", user.leadCount],
          ["Unique lead contacts", user.uniqueLeadCount],
          ["New leads", user.newLeadCount],
          ["Visit requests sent", user.visitsSent],
          ["Visit requests received", user.visitsReceived],
          ["Saved properties", user.saved?.length || 0],
        ].map(([label, count]) => (
          <div key={label} className="rounded-lg bg-[#f3f7fc] p-3">
            <span className="block text-sm text-[#58728b]">{label}</span>
            <strong className="mt-1 block text-xl">{count ?? 0}</strong>
          </div>
        ))}
      </div>
      <p className="mb-5 text-sm leading-relaxed text-[#58728b]">
        Leads are received property enquiries excluding spam. Repeat enquiries
        count separately; unique contacts count each sender once. Site visits
        are counted separately. Historical enquiries remain visible if a listing
        is deleted.
      </p>
      <div
        className="mb-5 flex flex-wrap gap-2"
        role="group"
        aria-label="User activity sections"
      >
        {[
          ["properties", `Properties (${listings.length})`],
          ["received", `Received enquiries & visits (${received.length})`],
          ["sent", `Sent enquiries & visits (${sent.length})`],
        ].map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={tab === key}
            onClick={() => setTab(key)}
            className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold ${tab === key ? "border-[#087fd4] bg-[#087fd4] text-white" : "border-[#d6e3ef] text-[#375774]"}`}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "properties" ? (
        <>
          <p className="mb-4 text-sm text-[#58728b]">
            All properties listed by {user.name}, including drafts and archived
            listings. Edit a property to inspect its full saved details.
          </p>
          {listings.length > 0 && (
            <div className="mb-5 space-y-2">
              {listings.map((property) => {
                const queries = received.filter(
                  (entry) =>
                    entry.propertyId === property.id && entry.kind !== "visit",
                );
                return (
                  <div
                    key={property.id}
                    className="flex flex-wrap justify-between gap-2 rounded-lg border border-[#e0eaf4] p-3 text-sm"
                  >
                    <strong>{property.title}</strong>
                    <span>
                      {queries.length} queries ·{" "}
                      {
                        queries.filter((entry) => entry.status !== "spam")
                          .length
                      }{" "}
                      leads ·{" "}
                      {
                        received.filter(
                          (entry) =>
                            entry.propertyId === property.id &&
                            entry.kind === "visit",
                        ).length
                      }{" "}
                      visits
                    </span>
                  </div>
                );
              })}
            </div>
          )}
          <AdminListings
            properties={listings}
            run={run}
            busy={busy}
            onChanged={onChanged}
          />
        </>
      ) : (
        <AdminEnquiries
          key={`${user.id}-${tab}`}
          enquiries={(tab === "received" ? received : sent).map(named)}
          run={run}
          busy={busy}
        />
      )}
    </section>
  );
}
