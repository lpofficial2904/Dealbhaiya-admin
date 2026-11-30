export default function AdminOverview({ stats, activity, storage }) {
  const cards = [
    ["Properties", stats.properties],
    ["Published", stats.published],
    ["Awaiting approval", stats.pending],
    ["Registered users", stats.users],
    ["Enquiries", stats.enquiries],
    ["New enquiries", stats.newEnquiries],
  ];
  return (
    <>
      {storage && (
        <div
          role="status"
          className={`mb-5 rounded-xl border px-4 py-3 text-sm ${storage === "mongodb" ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-amber-200 bg-amber-50 text-amber-900"}`}
        >
          <strong>
            {storage === "mongodb"
              ? "MongoDB connected"
              : "Local storage is active"}
          </strong>
          <p className="mt-1 text-xs">
            {storage === "mongodb"
              ? "Property and website changes are saved to MongoDB before success is confirmed."
              : "Changes are being saved on this computer, not to MongoDB Atlas. Start the backend in Atlas mode to save online."}
          </p>
        </div>
      )}
      <div
        className={`admin-stat-grid grid [grid-template-columns:repeat(3,_minmax(0,_1fr))] gap-[17px] mb-[26px]
max-[761px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[1101px]:gap-3 [&_article]:bg-white
[&_article]:bg-none [&_article]:border [&_article]:border-solid [&_article]:border-[#e0eaf3]
[&_article]:rounded-[12px] [&_article]:p-6 [&_article]:flex [&_article]:flex-col [&_article]:gap-[15px]
max-[1101px]:[&_article]:py-[19px] max-[761px]:[&_article]:px-[17px]
min-[761px]:max-[1101px]:[&_article]:px-[19px] max-[761px]:[&_article]:gap-3 [&_span]:text-[13px]
[&_span]:text-[#72879e] max-[761px]:[&_span]:text-[11px] [&_strong]:font-display [&_strong]:text-[35px]
[&_strong]:leading-[1.2] [&_strong]:font-extrabold [&_strong]:text-[#096ab3] max-[761px]:[&_strong]:text-[30px]`}
      >
        {cards.map(([label, value]) => (
          <article key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
          </article>
        ))}
      </div>
      <section
        className={`admin-panel p-6 border border-solid border-[#e0eaf3] rounded-[12px] bg-white bg-none mb-[22px] min-w-0
max-[761px]:py-5 max-[761px]:px-[17px] [&_h2]:text-[21px] [&_h2]:mb-3.5 [&_h2]:tracking-[-0.4px]
max-[761px]:[&_h2]:text-[19px] [&_>_p]:text-[13px] [&_>_p]:text-[#7b90a6] [&_>_p]:mb-4.5
[&_.admin-lead-message]:text-[#4d6f8c] [&_.admin-lead-message]:text-[13px]
[&_.admin-lead-message]:leading-[1.8] [&_.admin-lead-message]:mt-2.5 [&_.admin-lead-message]:mx-0
[&_.admin-lead-message]:mb-[17px]`}
      >
        <h2
          className={
            "m-0 font-display tracking-[-0.045em] text-[30px] leading-[1.3] font-extrabold max-[721px]:text-[25px] [&_span]:text-brand"
          }
        >
          Recent administrator activity
        </h2>
        {!activity.length && (
          <p
            className={
              "admin-muted text-[#8497ad] text-[13px] leading-[1.8] mt-2 mx-0 mb-[22px]"
            }
          >
            Changes to website content, listings, users and enquiries will
            appear here.
          </p>
        )}
        <div
          className={`admin-activity [&_>_div]:flex [&_>_div]:justify-between [&_>_div]:items-center [&_>_div]:py-[17px]
[&_>_div]:px-0 [&_>_div]:border-t [&_>_div]:border-solid [&_>_div]:border-t-[#edf1f6] [&_>_div]:gap-[15px]
max-[761px]:[&_>_div]:gap-[5px] max-[761px]:[&_>_div]:flex-wrap [&_strong]:text-[13px] [&_strong]:font-semibold
max-[761px]:[&_strong]:text-[12px] [&_small]:block [&_small]:text-[11px] [&_small]:text-[#8499ae]
[&_small]:mt-[7px] [&_small]:[overflow-wrap:anywhere] [&_time]:block [&_time]:text-[11px]
[&_time]:text-[#8499ae] [&_time]:mt-[7px] [&_time]:whitespace-nowrap max-[761px]:[&_time]:text-[10px]`}
        >
          {activity.map((item) => (
            <div key={item.id}>
              <span>
                <strong>{item.action}</strong>
                <small>
                  {item.actorName} · {item.target}
                </small>
              </span>
              <time>{new Date(item.createdAt).toLocaleString("en-IN")}</time>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
