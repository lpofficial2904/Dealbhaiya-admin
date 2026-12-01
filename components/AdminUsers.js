import { useState } from "react";
import AdminUserActivity, { accountLabels } from "./AdminUserActivity";

export default function AdminUsers({
  users,
  properties,
  enquiries,
  currentUser,
  run,
  busy,
  onChanged,
}) {
  const [search, setSearch] = useState("");
  const [accountType, setAccountType] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const selected = users.find((user) => user.id === selectedId);
  const filtered = users.filter(
    (user) =>
      (accountType === "all" ||
        (accountType === "unselected"
          ? !user.accountType
          : user.accountType === accountType)) &&
      (user.name + " " + user.email + " " + user.id)
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <>
      <div className="mb-5 grid grid-cols-2 gap-3 xl:grid-cols-4">
        {[
          ["All accounts", users.length],
          ...Object.entries(accountLabels).map(([key, label]) => [
            label,
            users.filter((user) => user.accountType === key).length,
          ]),
        ].map(([label, count]) => (
          <div
            key={label}
            className="rounded-xl border border-[#e0eaf4] bg-white p-4"
          >
            <span className="text-sm text-[#69829c]">{label}</span>
            <strong className="mt-1 block text-2xl">{count}</strong>
          </div>
        ))}
      </div>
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
          placeholder="Search users by name or email"
          aria-label="Search users"
          className={
            "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
          }
        />
        <select
          value={accountType}
          onChange={(event) => setAccountType(event.target.value)}
          aria-label="Filter by account type"
        >
          <option value="all">All account types</option>
          {Object.entries(accountLabels).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
          <option value="unselected">Account type not selected</option>
        </select>
      </div>
      <p
        className={
          "admin-muted text-[#8497ad] text-[13px] leading-[1.8] mt-2 mx-0 mb-[22px]"
        }
      >
        Blocked accounts cannot sign in or use existing sessions. Their
        properties are hidden from public search.
      </p>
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
              <th>User</th>
              <th>Account type</th>
              <th>Role</th>
              <th>Status</th>
              <th>Listings</th>
              <th>Queries sent</th>
              <th>Queries received</th>
              <th>Leads</th>
              <th>Visits received</th>
              <th>Joined</th>
              <th>Activity</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((user) => (
              <tr key={user.id}>
                <td>
                  <strong>
                    {user.name}
                    {user.id === currentUser.id ? " (you)" : ""}
                  </strong>
                  <small>{user.email}</small>
                </td>
                <td>
                  {accountLabels[user.accountType] ||
                    (user.role === "admin" ? "Administrator" : "Not selected")}
                </td>
                <td>
                  <select
                    value={user.role}
                    disabled={busy || user.id === currentUser.id}
                    onChange={(e) =>
                      run(
                        "/admin/users/" + user.id,
                        {
                          method: "PATCH",
                          body: JSON.stringify({ role: e.target.value }),
                        },
                        "User permissions updated.",
                      )
                    }
                    aria-label={"Role for " + user.email}
                    className={
                      "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
                    }
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </td>
                <td>
                  <select
                    value={user.status}
                    disabled={busy || user.id === currentUser.id}
                    onChange={(e) =>
                      run(
                        "/admin/users/" + user.id,
                        {
                          method: "PATCH",
                          body: JSON.stringify({ status: e.target.value }),
                        },
                        "User status updated.",
                      )
                    }
                    aria-label={"Status for " + user.email}
                    className={
                      "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
                    }
                  >
                    <option value="active">Active</option>
                    <option value="blocked">Blocked</option>
                  </select>
                </td>
                <td>{user.propertyCount}</td>
                <td>{user.enquiriesSent ?? 0}</td>
                <td>{user.enquiriesReceived ?? 0}</td>
                <td>
                  {user.leadCount ?? 0}
                  <small>{user.newLeadCount ?? 0} new</small>
                </td>
                <td>{user.visitsReceived ?? 0}</td>
                <td>{new Date(user.createdAt).toLocaleDateString("en-IN")}</td>
                <td>
                  <button
                    type="button"
                    aria-expanded={selectedId === user.id}
                    onClick={() =>
                      setSelectedId(selectedId === user.id ? null : user.id)
                    }
                    className="cursor-pointer whitespace-nowrap rounded-lg border border-[#c7dbf6] px-3 py-2 font-semibold text-brand"
                  >
                    {selectedId === user.id ? "Hide details" : "View details"}
                  </button>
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
            No matching users.
          </p>
        )}
      </div>
      {selected && (
        <AdminUserActivity
          key={selected.id}
          user={selected}
          users={users}
          properties={properties}
          enquiries={enquiries}
          run={run}
          busy={busy}
          onChanged={onChanged}
          onClose={() => setSelectedId(null)}
        />
      )}
    </>
  );
}
