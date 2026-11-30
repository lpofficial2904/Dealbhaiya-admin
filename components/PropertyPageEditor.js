import { Field } from "./AdminFields";

const sections = [
  "about",
  "highlights",
  "additionalDetails",
  "gallery",
  "milestones",
  "developer",
  "brochure",
  "calculator",
  "marketResearch",
  "floorPlans",
  "facilities",
  "notebook",
];
const label = (key) =>
  key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

export default function PropertyPageEditor({ value, onChange }) {
  const update = (key, next) => onChange({ ...value, [key]: next });
  function updateRow(key, index, field, nextValue) {
    update(
      key,
      value[key].map((row, rowIndex) =>
        rowIndex === index ? { ...row, [field]: nextValue } : row,
      ),
    );
  }
  function removeRow(key, index) {
    update(
      key,
      value[key].filter((_, rowIndex) => rowIndex !== index),
    );
  }
  return (
    <fieldset className="space-y-5 rounded-xl border border-slate-200 p-4">
      <legend className="px-2 text-sm font-bold">
        Property page content & visibility
      </legend>
      <p className="text-xs text-slate-500">
        Manage the public detail cards here. Leave custom lists empty to use the
        property's saved details. Changes appear after saving this property.
      </p>
      <SectionVisibility
        value={value.visibility}
        onChange={(next) => update("visibility", next)}
      />
      <label className="grid gap-2 text-xs">
        Key highlights (one per line, up to 20)
        <textarea
          rows={4}
          maxLength={6000}
          value={(value.highlights || []).join("\n")}
          onChange={(e) => update("highlights", e.target.value.split("\n"))}
        />
      </label>
      {["additionalDetails", "milestones"].map((key) => (
        <div key={key} className="space-y-3">
          <h4 className="text-sm font-semibold">
            {label(key)}{" "}
            {key === "additionalDetails"
              ? "(added below standard details)"
              : "(replaces automatic milestones)"}
          </h4>
          {(value[key] || []).map((row, i) => (
            <div key={i} className="grid gap-2 sm:grid-cols-[1fr_1fr_auto]">
              <input
                aria-label={`${label(key)} label ${i + 1}`}
                placeholder="Label"
                maxLength={100}
                value={row.label}
                onChange={(e) => updateRow(key, i, "label", e.target.value)}
              />
              <input
                aria-label={`${label(key)} value ${i + 1}`}
                placeholder={key === "milestones" ? "Date or status" : "Value"}
                maxLength={300}
                value={row.value}
                onChange={(e) => updateRow(key, i, "value", e.target.value)}
              />
              <button
                type="button"
                className="text-xs text-red-700"
                onClick={() => removeRow(key, i)}
              >
                Remove
              </button>
            </div>
          ))}
          <button
            type="button"
            disabled={(value[key] || []).length >= 20}
            className="rounded border border-slate-200 px-3 py-2 text-xs"
            onClick={() =>
              update(key, [...(value[key] || []), { label: "", value: "" }])
            }
          >
            Add {key === "milestones" ? "milestone" : "detail"}
          </button>
        </div>
      ))}
      <div className="grid gap-4 sm:grid-cols-2">
        {["approvalStatus", "approvedBy"].map((key) => (
          <label key={key} className="grid gap-2 text-xs">
            {label(key)}
            <input
              maxLength={200}
              value={value[key] || ""}
              onChange={(e) => update(key, e.target.value)}
            />
          </label>
        ))}
      </div>
      <h4 className="text-sm font-semibold">Developer profile</h4>
      <div className="grid gap-4 sm:grid-cols-2">
        {["name", "companyType", "builderId", "serviceArea", "reraNumber"].map(
          (key) => (
            <label key={key} className="grid gap-2 text-xs">
              Developer {label(key)}
              <input
                maxLength={200}
                value={value.developer?.[key] || ""}
                onChange={(e) =>
                  update("developer", {
                    ...value.developer,
                    [key]: e.target.value,
                  })
                }
              />
            </label>
          ),
        )}
      </div>
      <label className="flex items-center gap-2 text-xs">
        <input
          type="checkbox"
          checked={value.developer?.verified === true}
          onChange={(e) =>
            update("developer", {
              ...value.developer,
              verified: e.target.checked,
            })
          }
        />
        Developer verified by admin
      </label>
    </fieldset>
  );
}

export function SectionVisibility({ value = {}, onChange }) {
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      {sections.map((key) => (
        <label key={key} className="flex items-center gap-2 text-xs">
          <input
            type="checkbox"
            checked={value?.[key] !== false}
            onChange={(e) => onChange({ ...value, [key]: e.target.checked })}
          />
          Show {key === "calculator" ? "Loan calculator" : label(key)}
        </label>
      ))}
    </div>
  );
}

export function PropertyPageSettings({ value = {}, onChange }) {
  const titles = {
    about: "About Property",
    highlights: "Key Highlights",
    additionalDetails: "Additional Details",
    gallery: "Property Gallery",
    milestones: "Property Milestones",
    developer: "Developer Details",
  };
  return (
    <div className="space-y-5">
      <p className="text-sm text-slate-500">
        Global defaults for property detail pages. Individual property settings
        can hide additional sections.
      </p>
      <SectionVisibility
        value={value.visibility}
        onChange={(visibility) => onChange({ ...value, visibility })}
      />
      <div className="grid gap-4 sm:grid-cols-2">
        {Object.entries(titles).map(([key, fallback]) => (
          <Field
            key={key}
            label={label(key) + " title"}
            value={value.titles?.[key] ?? fallback}
            onChange={(title) =>
              onChange({ ...value, titles: { ...value.titles, [key]: title } })
            }
          />
        ))}
      </div>
    </div>
  );
}
