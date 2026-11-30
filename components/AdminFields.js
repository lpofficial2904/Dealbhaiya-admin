import { useState } from "react";
import { api } from "../lib/api";

export function ImageField({ label, value, onChange }) {
  const [uploading, setUploading] = useState(false),
    [error, setError] = useState("");
  async function upload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError("Maximum file size is 5 MB.");
      return;
    }
    setUploading(true);
    setError("");
    try {
      const data = await api("/admin/uploads", {
        method: "POST",
        body: file,
        headers: { "Content-Type": "application/octet-stream" },
      });
      onChange(data.url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }
  return (
    <div
      className={`admin-image-field [&_>_label:first-child]:flex [&_>_label:first-child]:flex-col [&_>_label:first-child]:gap-2
[&_>_label:first-child]:text-[12px] [&_>_label:first-child]:font-semibold
[&_>_label:first-child]:text-[#496984] [&_>_label:first-child]:min-w-0 [&_input:not([type='file'])]:border
[&_input:not([type='file'])]:border-solid [&_input:not([type='file'])]:border-[#d9e5ef]
[&_input:not([type='file'])]:rounded-[7px] [&_input:not([type='file'])]:w-full
[&_input:not([type='file'])]:py-[11px] [&_input:not([type='file'])]:px-3
[&_input:not([type='file'])]:bg-[#fcfdff] [&_input:not([type='file'])]:bg-none
[&_input:not([type='file'])]:text-[14px] [&_input:not([type='file'])]:text-[#244d6d]
[&_input:not([type='file'])]:min-w-0 [&_input:not([type='file'])]:min-h-[42px]
max-[761px]:[&_input:not([type='file'])]:text-[16px] min-w-0 [&_>_img]:w-full [&_>_img]:max-w-[300px]
[&_>_img]:h-[125px] [&_>_img]:object-contain [&_>_img]:bg-white [&_>_img]:bg-none [&_>_img]:border
[&_>_img]:border-solid [&_>_img]:border-[#e5edf6] [&_>_img]:rounded-[8px] [&_>_img]:mt-3
max-[761px]:[&_>_img]:max-w-full [&_.form-error]:mt-2.5`}
      data-uploading={uploading}
    >
      <label>
        {label}
        <input
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder="HTTPS image URL or uploaded file"
          className={
            "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
          }
        />
      </label>
      <label
        className={`admin-upload inline-flex relative items-center gap-[9px] text-[11px] text-[#0a77be] border border-solid
border-[#cfe3f4] rounded-[6px] py-2 px-[11px] mt-[9px] cursor-pointer overflow-hidden [&_input]:absolute
[&_input]:top-0 [&_input]:right-0 [&_input]:bottom-0 [&_input]:left-0 [&_input]:w-full [&_input]:opacity-[0]
[&_input]:cursor-pointer focus-within:[outline:2px_solid_#77b9ee] focus-within:[outline-offset:3px]`}
      >
        {uploading ? "Uploading..." : "Upload image"}
        <input
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={upload}
          disabled={uploading}
          className={
            "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
          }
        />
      </label>
      {value && (
        <img
          src={value}
          alt={label}
          loading="lazy"
          className={"max-w-full block"}
        />
      )}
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
    </div>
  );
}

export function Field({
  label,
  value,
  onChange,
  type = "text",
  options,
  min,
  max,
  help,
}) {
  if (type === "image")
    return <ImageField label={label} value={value} onChange={onChange} />;
  if (type === "checkbox")
    return (
      <label
        className={
          "admin-check flex items-center gap-2.5 min-h-[42px] text-[13px] text-[#4e6d88] leading-[1.6] [&_input]:w-[17px] [&_input]:h-[17px] [&_input]:shrink-0 [&_input]:accent-[#007dd8]"
        }
      >
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(e) => onChange(e.target.checked)}
          className={
            "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
          }
        />
        <span>{label}</span>
      </label>
    );
  return (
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
      {label}
      {type === "textarea" ? (
        <textarea
          rows="3"
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className={
            "m-0 resize-y [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
          }
        />
      ) : type === "select" ? (
        <select
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className={
            "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
          }
        >
          {options.map((option) => {
            const v = typeof option === "string" ? option : option.value;
            return (
              <option key={v} value={v}>
                {typeof option === "string" ? option : option.label}
              </option>
            );
          })}
        </select>
      ) : (
        <input
          type={type}
          value={value ?? ""}
          min={min}
          max={max}
          onChange={(e) =>
            onChange(
              type === "number" ? Number(e.target.value) : e.target.value,
            )
          }
          className={
            "m-0 [-webkit-tap-highlight-color:transparent] focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]"
          }
        />
      )}
      {help && <small>{help}</small>}
    </label>
  );
}

export const newId = () =>
  globalThis.crypto?.randomUUID?.() ||
  "entry-" + Date.now() + "-" + Math.random().toString(36).slice(2, 8);

export function CollectionEditor({
  title,
  items,
  onChange,
  fields,
  createItem,
  max = 50,
}) {
  function update(index, key, value) {
    onChange(
      items.map((item, i) => (i === index ? { ...item, [key]: value } : item)),
    );
  }
  function move(index, delta) {
    const next = [...items],
      target = index + delta;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  }
  return (
    <section className={"admin-collection mt-[15px]"}>
      <div
        className={`admin-section-heading flex items-center justify-between gap-[15px] mt-[22px] mx-0 mb-[17px]
max-[761px]:items-start [&_h3]:text-[18px] [&_h3]:tracking-[-0.3px] max-[761px]:[&_h3]:text-[16px]
max-[761px]:[&_h3]:leading-[1.6] [&_p]:text-[11px] [&_p]:text-[#8b9db0] [&_p]:mt-1.5
max-[761px]:[&_.button]:text-[11px] max-[761px]:[&_.button]:py-2 max-[761px]:[&_.button]:px-[11px]
max-[761px]:[&_.button]:min-h-[35px]`}
      >
        <h3 className={"m-0 font-display tracking-[-0.045em] font-[750]"}>
          {title}
        </h3>
        <button
          type="button"
          className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 border border-solid
rounded-[9px] font-bold [transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-2px)]
hover:shadow-[0_6px_18px_#075dcb35] button-outline bg-white bg-none text-brand border-[#c7dbf6] shadow-none
button-small py-[11px] px-4.5 min-h-[42px] text-[13px]`}
          disabled={items.length >= max}
          onClick={() => onChange([...items, { id: newId(), ...createItem() }])}
        >
          Add item
        </button>
      </div>
      {!items.length && (
        <p
          className={
            "admin-muted text-[#8497ad] text-[13px] leading-[1.8] mt-2 mx-0 mb-[22px]"
          }
        >
          No entries yet.
        </p>
      )}
      {items.map((item, index) => (
        <article
          className={`admin-content-item border border-solid border-[#e2eaf3] bg-[#fbfdff] bg-none rounded-[10px] p-[19px] mb-[17px]
min-w-0 max-[761px]:py-[15px] max-[761px]:px-3 [&_h4]:text-[15px] [&_h4]:mb-[15px] [&_h4]:font-[650]`}
          key={item.id || index}
        >
          <div
            className={`admin-item-controls flex items-center gap-3 mb-[19px] max-[761px]:items-start max-[761px]:gap-2.5
max-[371px]:flex-wrap [&_>_strong]:text-[13px] [&_>_strong]:font-[650] [&_>_strong]:[flex:1]
[&_>_strong]:min-w-0 [&_>_strong]:[overflow-wrap:anywhere] max-[761px]:[&_>_strong]:text-[12px]
max-[371px]:[&_>_strong]:[flex:0_0_100%] [&_>_button]:text-[11px] [&_>_button]:whitespace-nowrap
[&_>_button]:py-[5px] [&_>_button]:px-0 [&_>_button]:text-[#3180b8] max-[761px]:[&_>_button]:text-[10px]
[&_>_button.delete-button]:text-[#b45360] [&_>_button:disabled]:text-[#c0ccd8]
[&_>_button:disabled]:cursor-default`}
          >
            <strong>
              {item.title ||
                item.label ||
                item.name ||
                item.question ||
                "Item " + (index + 1)}
            </strong>
            <button
              type="button"
              onClick={() => move(index, -1)}
              disabled={index === 0}
              aria-label="Move earlier"
              className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer text-inherit border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px]`}
            >
              Up
            </button>
            <button
              type="button"
              onClick={() => move(index, 1)}
              disabled={index === items.length - 1}
              aria-label="Move later"
              className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer text-inherit border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px]`}
            >
              Down
            </button>
            <button
              type="button"
              className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] delete-button text-[12px] text-[#be4852]`}
              onClick={() => onChange(items.filter((_, i) => i !== index))}
            >
              Remove
            </button>
          </div>
          <div
            className={
              "admin-fields-grid grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[18px_20px] max-[761px]:[grid-template-columns:1fr] max-[1101px]:gap-4"
            }
          >
            {fields.map(({ key, ...fieldProps }) => (
              <Field
                key={key}
                {...fieldProps}
                value={item[key]}
                onChange={(value) => update(index, key, value)}
              />
            ))}
          </div>
        </article>
      ))}
    </section>
  );
}
