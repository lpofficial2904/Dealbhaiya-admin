import { useState } from "react";
import { ImageField } from "./AdminFields";

export default function AdminMedia({ media, run, busy, onChanged, notify }) {
  const [uploaded, setUploaded] = useState(""),
    [deleting, setDeleting] = useState(null);
  return (
    <>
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
          Media library
        </h2>
        <p className={"m-0 leading-[1.7]"}>
          Upload photos for properties, banners, your logo and locality cards.
          Images in use cannot be deleted.
        </p>
        <ImageField
          label="Upload a new image"
          value={uploaded}
          onChange={async (value) => {
            setUploaded(value);
            if (value.startsWith("/uploads/"))
              await onChanged("Image uploaded.");
          }}
        />
      </section>
      <div
        className={`admin-media-grid grid [grid-template-columns:repeat(auto-fill,_minmax(220px,_1fr))] gap-4.5
max-[371px]:[grid-template-columns:1fr]
min-[371px]:max-[761px]:[grid-template-columns:repeat(2,_minmax(0,_1fr))] max-[761px]:gap-[11px]`}
      >
        {media.map((item) => (
          <article
            className={`admin-media-item [&_input]:border [&_input]:border-solid [&_input]:border-[#d6e3ef] [&_input]:bg-white
[&_input]:bg-none [&_input]:rounded-[7px] [&_input]:py-2.5 [&_input]:px-3 [&_input]:text-[13px]
[&_input]:text-[#375774] [&_input]:min-h-[41px] bg-white bg-none border border-solid border-[#e0eaf4]
rounded-[10px] overflow-hidden p-3 min-w-0 max-[761px]:p-[9px] [&_>_img]:w-full [&_>_img]:h-[160px]
[&_>_img]:object-cover [&_>_img]:rounded-[6px] [&_>_img]:bg-[#f2f7fc] [&_>_img]:bg-none
max-[761px]:[&_>_img]:h-[130px] [&_>_small]:block [&_>_small]:text-[10px] [&_>_small]:text-[#90a2b4]
[&_>_small]:my-2.5 [&_>_input]:w-full [&_>_input]:text-[10px] [&_>_input]:p-2 [&_>_input]:min-h-[34px]
[&_>_div]:flex [&_>_div]:flex-wrap [&_>_div]:gap-[13px] [&_>_div]:mt-[13px] [&_.text-link]:text-[11px]
max-[761px]:[&_.text-link]:text-[10px] [&_.delete-button]:text-[11px]
max-[761px]:[&_.delete-button]:text-[10px]`}
            key={item.name}
          >
            {item.url.endsWith(".mp4") ? (
              <video
                src={item.url}
                controls
                preload="metadata"
                className="max-w-full"
              />
            ) : (
              <img
                src={item.url}
                alt="Uploaded website asset"
                loading="lazy"
                className={"max-w-full block"}
              />
            )}
            <small>{Math.ceil(item.size / 1024)} KB</small>
            <input
              aria-label="Image URL"
              readOnly
              value={item.url}
              onFocus={(e) => e.target.select()}
              className={
                "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
              }
            />
            <div>
              <button
                className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] inline-flex items-center gap-[9px] text-[14px] font-bold text-brand
hover:underline`}
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(
                      new URL(item.url, window.location.origin).href,
                    );
                    notify("Image URL copied.");
                  } catch {
                    notify("Select the image URL and copy it.");
                  }
                }}
              >
                Copy URL
              </button>
              {deleting === item.name ? (
                <>
                  <button
                    className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] delete-button text-[12px] text-[#be4852]`}
                    disabled={busy}
                    onClick={async () => {
                      if (
                        await run(
                          "/admin/media/" + item.name,
                          { method: "DELETE" },
                          "Unused image deleted.",
                        )
                      )
                        setDeleting(null);
                    }}
                  >
                    Confirm delete
                  </button>
                  <button
                    className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] inline-flex items-center gap-[9px] text-[14px] font-bold text-brand
hover:underline`}
                    onClick={() => setDeleting(null)}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] delete-button text-[12px] text-[#be4852]`}
                  onClick={() => setDeleting(item.name)}
                >
                  Delete
                </button>
              )}
            </div>
          </article>
        ))}
      </div>
      {!media.length && (
        <p
          className={
            "m-0 leading-[1.7] admin-empty py-10 px-4.5 text-center text-[#8396ac] text-[14px]"
          }
        >
          No uploaded images yet.
        </p>
      )}
    </>
  );
}
