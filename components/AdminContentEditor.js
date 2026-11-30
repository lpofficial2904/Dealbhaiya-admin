import { PropertyPageSettings } from "./PropertyPageEditor";
import { useState } from "react";
import { api } from "../lib/api";
import { Field, CollectionEditor, newId } from "./AdminFields";

const copy = (value) => JSON.parse(JSON.stringify(value));
const label = (key) =>
  key.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());
const actionOptions = ["link", "post"];
const linkFields = [
  { key: "label", label: "Label" },
  { key: "action", label: "Action", type: "select", options: actionOptions },
  {
    key: "href",
    label: "Destination",
    help: "Internal page path or HTTPS URL. Not used for the post action.",
  },
];
const linkItem = () => ({ label: "New link", action: "link", href: "/" });
const footerSocialPlatforms = [
  ["facebook", "Facebook"],
  ["whatsapp", "WhatsApp"],
  ["instagram", "Instagram"],
  ["youtube", "YouTube"],
];

export const contentSections = [
  "Brand & Contact",
  "Homepage",
  "Banners",
  "Localities",
  "Services",
  "FAQs",
  "Navigation",
  "Footer",
  "Pages",
  "SEO",
  "Property Options",
  "Property Pages",
];

export default function AdminContentEditor({
  site,
  revision,
  properties,
  section,
  onSaved,
}) {
  const [draft, setDraft] = useState(() => copy(site)),
    [saving, setSaving] = useState(false),
    [error, setError] = useState("");
  const [pageSlug, setPageSlug] = useState(Object.keys(site.pages)[0] || ""),
    [newSlug, setNewSlug] = useState("");
  const update = (group, key, value) =>
    setDraft((d) => ({ ...d, [group]: { ...d[group], [key]: value } }));
  const home = (key, value) => update("home", key, value);
  const setPage = (page) =>
    setDraft((d) => ({ ...d, pages: { ...d.pages, [pageSlug]: page } }));
  async function save(e) {
    e.preventDefault();
    if (e.currentTarget.querySelector('[data-uploading="true"]')) {
      setError("Wait for image uploads to finish before saving.");
      return;
    }
    setSaving(true);
    setError("");
    try {
      const saved = await api("/admin/site", {
        method: "PUT",
        body: JSON.stringify({ site: draft, revision }),
      });
      const submittedSocialLinks = draft.footer.socialLinks;
      if (
        submittedSocialLinks &&
        footerSocialPlatforms.some(
          ([platform]) =>
            (submittedSocialLinks[platform]?.trim() || "") !==
            (saved.site?.footer?.socialLinks?.[platform] || ""),
        )
      ) {
        setError(
          "The server did not save your social links. Your entries are still here. Reload the backend before trying again.",
        );
        return;
      }
      await onSaved("Website content saved.");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }
  function createPage() {
    const slug = newSlug.trim().toLowerCase();
    if (
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) ||
      draft.pages[slug] ||
      ["admin", "api", "properties", "property", "account", "saved"].includes(
        slug,
      )
    ) {
      setError(
        "Choose an unused lowercase page slug, using letters, numbers and hyphens.",
      );
      return;
    }
    setDraft((d) => ({
      ...d,
      pages: {
        ...d.pages,
        [slug]: {
          slug,
          title: "New page",
          intro: "",
          published: false,
          sections: [],
        },
      },
    }));
    setPageSlug(slug);
    setNewSlug("");
    setError("");
  }
  const currentPage = draft.pages[pageSlug];
  return (
    <form
      className={`admin-content-editor border border-solid border-[#e0eaf4] rounded-[12px] bg-white bg-none pt-0 px-6 pb-[25px]
min-w-0 max-[761px]:px-[15px] min-[761px]:max-[1101px]:px-[19px]`}
      onSubmit={save}
    >
      <div
        className={`admin-save-bar sticky top-0 z-[4] bg-[#fffffff5] bg-none [backdrop-filter:blur(6px)] flex items-center
justify-between gap-4.5 border-b border-solid border-b-[#e8eff7] py-[21px] px-0 mb-6 max-[371px]:items-start
max-[761px]:gap-3 max-[761px]:py-[17px] [&_h2]:text-[23px] [&_h2]:tracking-[-0.4px]
max-[371px]:[&_h2]:text-[18px] min-[371px]:max-[761px]:[&_h2]:text-[20px] [&_p]:text-[12px] [&_p]:leading-[1.6]
[&_p]:mt-1.5 [&_p]:text-[#8a9eb2] max-[761px]:[&_p]:text-[10px] [&_>_.button]:whitespace-nowrap
max-[761px]:[&_.button]:text-[11px] max-[761px]:[&_.button]:py-2.5 max-[761px]:[&_.button]:px-[13px]
max-[761px]:[&_.button]:min-h-[37px]`}
      >
        <div>
          <h2
            className={
              "m-0 font-display tracking-[-0.045em] text-[30px] leading-[1.3] font-extrabold max-[721px]:text-[25px] [&_span]:text-brand"
            }
          >
            {section}
          </h2>
          <p className={"m-0 leading-[1.7]"}>
            Changes are published when you save. Website updates do not require
            a rebuild.
          </p>
        </div>
        <button
          className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 bg-transparent
bg-[linear-gradient(150deg,_#087df4,_#0056cf_70%,_#00469d)] border border-solid border-transparent
rounded-[9px] text-white font-bold shadow-[0_5px_13px_#075dcb18] [transition:transform_0.2s,_box-shadow_0.2s]
hover:[transform:translateY(-2px)] hover:shadow-[0_6px_18px_#075dcb35] button-small py-[11px] px-4.5
min-h-[42px] text-[13px]`}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save changes"}
        </button>
      </div>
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
      {section === "Property Pages" && (
        <PropertyPageSettings
          value={draft.propertyPage}
          onChange={(propertyPage) =>
            setDraft((current) => ({ ...current, propertyPage }))
          }
        />
      )}
      {section === "Brand & Contact" && (
        <div
          className={
            "admin-fields-grid grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[18px_20px] max-[761px]:[grid-template-columns:1fr] max-[1101px]:gap-4"
          }
        >
          {Object.keys(draft.brand).map((key) => (
            <Field
              key={key}
              label={
                key === "city"
                  ? "Primary market city"
                  : key === "region"
                    ? "Primary market state"
                    : key === "serviceArea"
                      ? "Coverage area"
                      : label(key)
              }
              type={key === "logoUrl" ? "image" : "text"}
              value={draft.brand[key]}
              onChange={(value) => update("brand", key, value)}
            />
          ))}
        </div>
      )}
      {section === "Homepage" && (
        <>
          <div
            className={
              "admin-fields-grid grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[18px_20px] max-[761px]:[grid-template-columns:1fr] max-[1101px]:gap-4"
            }
          >
            <Field
              label="Slideshow interval (milliseconds)"
              type="number"
              min={1000}
              max={30000}
              value={draft.home.autoplayMs}
              onChange={(value) => home("autoplayMs", value)}
            />
            <Field
              label="Desktop banner height"
              type="number"
              min={300}
              max={800}
              value={draft.home.bannerHeightDesktop}
              onChange={(value) => home("bannerHeightDesktop", value)}
            />
            <Field
              label="Mobile banner height"
              type="number"
              min={200}
              max={500}
              value={draft.home.bannerHeightMobile}
              onChange={(value) => home("bannerHeightMobile", value)}
            />
            <Field
              label="Recommended property selection"
              type="select"
              options={[
                { value: "all", label: "All published properties" },
                { value: "selected", label: "Only featured properties" },
              ]}
              value={draft.home.featuredMode || "all"}
              onChange={(value) => home("featuredMode", value)}
            />
            <Field
              label="Approve owner listings before publication"
              type="checkbox"
              value={draft.moderation.requireApproval}
              onChange={(value) =>
                update("moderation", "requireApproval", value)
              }
            />
          </div>
          <div
            className={
              "admin-fields-grid grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[18px_20px] max-[761px]:[grid-template-columns:1fr] max-[1101px]:gap-4"
            }
          >
            <Field
              label="Recommended property count"
              type="number"
              min={1}
              max={24}
              value={draft.home.featuredLimit}
              onChange={(value) => home("featuredLimit", value)}
            />
          </div>
          <h3
            className={
              "font-display font-[750] admin-subtitle text-[17px] tracking-[-0.2px] mt-7 mx-0 mb-5 max-[761px]:text-[16px] max-[761px]:mt-[23px] max-[761px]:mb-[17px]"
            }
          >
            Recommended categories
          </h3>
          <div className={"admin-checkbox-row flex flex-wrap gap-[8px_22px]"}>
            {draft.catalogs.propertyTypes.map((type) => (
              <Field
                key={type}
                label={type}
                type="checkbox"
                value={draft.home.featuredCategories.includes(type)}
                onChange={(checked) =>
                  home(
                    "featuredCategories",
                    checked
                      ? [...draft.home.featuredCategories, type]
                      : draft.home.featuredCategories.filter(
                          (value) => value !== type,
                        ),
                  )
                }
              />
            ))}
          </div>
          <h3
            className={
              "font-display font-[750] admin-subtitle text-[17px] tracking-[-0.2px] mt-7 mx-0 mb-5 max-[761px]:text-[16px] max-[761px]:mt-[23px] max-[761px]:mb-[17px]"
            }
          >
            Visible sections
          </h3>
          <div className={"admin-checkbox-row flex flex-wrap gap-[8px_22px]"}>
            {Object.entries(draft.home.visibility).map(([key, value]) => (
              <Field
                key={key}
                label={label(key)}
                type="checkbox"
                value={value}
                onChange={(checked) =>
                  home("visibility", {
                    ...draft.home.visibility,
                    [key]: checked,
                  })
                }
              />
            ))}
          </div>
          <h3
            className={
              "font-display font-[750] admin-subtitle text-[17px] tracking-[-0.2px] mt-7 mx-0 mb-5 max-[761px]:text-[16px] max-[761px]:mt-[23px] max-[761px]:mb-[17px]"
            }
          >
            Homepage headings & text
          </h3>
          <div
            className={
              "admin-fields-grid grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[18px_20px] max-[761px]:[grid-template-columns:1fr] max-[1101px]:gap-4"
            }
          >
            {Object.entries(draft.home.text).map(([key, value]) => (
              <Field
                key={key}
                label={label(key)}
                value={value}
                onChange={(next) =>
                  home("text", { ...draft.home.text, [key]: next })
                }
              />
            ))}
          </div>
        </>
      )}
      {section === "Banners" && (
        <CollectionEditor
          title="Homepage banners"
          items={draft.home.banners}
          onChange={(value) => home("banners", value)}
          max={20}
          createItem={() => ({
            propertyId: "",
            title: "New banner",
            subtitle: "",
            image: "",
            priceText: "",
            ctaLabel: "Explore",
            href: "/properties",
            active: true,
          })}
          fields={[
            { key: "active", label: "Visible", type: "checkbox" },
            {
              key: "propertyId",
              label: "Linked property",
              type: "select",
              options: [
                { value: "", label: "Custom banner" },
                ...properties.map((p) => ({
                  value: p.id,
                  label:
                    p.title + " (" + (p.publicationStatus || "published") + ")",
                })),
              ],
            },
            { key: "title", label: "Title override (optional)" },
            { key: "subtitle", label: "Subtitle override (optional)" },
            { key: "priceText", label: "Price text override (optional)" },
            { key: "image", label: "Image override (optional)", type: "image" },
            { key: "ctaLabel", label: "Button label" },
            { key: "href", label: "Button destination override" },
          ]}
        />
      )}
      {section === "Localities" && (
        <CollectionEditor
          title="Locality cards"
          items={draft.home.localities}
          onChange={(value) => home("localities", value)}
          max={40}
          createItem={() => ({
            name: "New locality",
            description: "",
            image: "",
            active: true,
          })}
          fields={[
            { key: "name", label: "Locality name" },
            { key: "description", label: "Description" },
            { key: "image", label: "Photo", type: "image" },
            { key: "active", label: "Visible", type: "checkbox" },
          ]}
        />
      )}
      {section === "Services" && (
        <CollectionEditor
          title="Service cards"
          items={draft.home.services}
          onChange={(value) => home("services", value)}
          max={20}
          createItem={() => ({
            title: "New service",
            description: "",
            icon: "home",
            label: "Learn more",
            action: "link",
            href: "/properties",
          })}
          fields={[
            { key: "title", label: "Title" },
            { key: "description", label: "Description", type: "textarea" },
            {
              key: "icon",
              label: "Icon",
              type: "select",
              options: [
                "home",
                "loan",
                "tag",
                "shield",
                "building",
                "key",
                "support",
                "people",
                "pin",
              ],
            },
            { key: "label", label: "Button label" },
            {
              key: "action",
              label: "Action",
              type: "select",
              options: ["link", "post", "emi"],
            },
            { key: "href", label: "Link destination" },
          ]}
        />
      )}
      {section === "FAQs" && (
        <CollectionEditor
          title="Frequently asked questions"
          items={draft.home.faqs}
          onChange={(value) => home("faqs", value)}
          createItem={() => ({ question: "New question", answer: "" })}
          fields={[
            { key: "question", label: "Question" },
            { key: "answer", label: "Answer", type: "textarea" },
          ]}
        />
      )}
      {section === "Navigation" && (
        <CollectionEditor
          title="Upper navigation"
          items={draft.navigation}
          onChange={(value) => setDraft((d) => ({ ...d, navigation: value }))}
          max={20}
          createItem={linkItem}
          fields={linkFields}
        />
      )}
      {(section === "Footer" || section === "Social Links") && (
        <fieldset className="mb-6 min-w-0 rounded-lg border border-slate-200 p-4">
          <legend className="px-1 text-sm font-bold text-slate-900">
            Social links
          </legend>
          <p className="mb-3 text-sm text-slate-600">
            Add public HTTPS links for the footer. Leave a field blank to hide
            that platform.
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {footerSocialPlatforms.map(([platform, name]) => (
              <Field
                key={platform}
                label={`${name} URL`}
                type="url"
                value={draft.footer.socialLinks?.[platform] || ""}
                onChange={(value) =>
                  update("footer", "socialLinks", {
                    ...draft.footer.socialLinks,
                    [platform]: value,
                  })
                }
              />
            ))}
          </div>
        </fieldset>
      )}
      {section === "Footer" && (
        <>
          <div
            className={
              "admin-fields-grid grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[18px_20px] max-[761px]:[grid-template-columns:1fr] max-[1101px]:gap-4"
            }
          >
            {Object.entries(draft.footer)
              .filter(([key]) => key !== "groups" && key !== "socialLinks")
              .map(([key, value]) => (
                <Field
                  key={key}
                  label={label(key)}
                  type="textarea"
                  value={value}
                  onChange={(next) => update("footer", key, next)}
                />
              ))}
          </div>

          <div
            className={`admin-section-heading flex items-center justify-between gap-[15px] mt-[22px] mx-0 mb-[17px]
max-[761px]:items-start [&_h3]:text-[18px] [&_h3]:tracking-[-0.3px] max-[761px]:[&_h3]:text-[16px]
max-[761px]:[&_h3]:leading-[1.6] [&_p]:text-[11px] [&_p]:text-[#8b9db0] [&_p]:mt-1.5
max-[761px]:[&_.button]:text-[11px] max-[761px]:[&_.button]:py-2 max-[761px]:[&_.button]:px-[11px]
max-[761px]:[&_.button]:min-h-[35px]`}
          >
            <h3 className={"m-0 font-display tracking-[-0.045em] font-[750]"}>
              Footer columns
            </h3>
            <button
              type="button"
              className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 border border-solid
rounded-[9px] font-bold [transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-2px)]
hover:shadow-[0_6px_18px_#075dcb35] button-outline bg-white bg-none text-brand border-[#c7dbf6] shadow-none
button-small py-[11px] px-4.5 min-h-[42px] text-[13px]`}
              disabled={draft.footer.groups.length >= 5}
              onClick={() =>
                update("footer", "groups", [
                  ...draft.footer.groups,
                  { id: newId(), title: "New column", links: [] },
                ])
              }
            >
              Add column
            </button>
          </div>
          {draft.footer.groups.map((group, index) => (
            <div
              className={
                "admin-footer-group pt-6 mt-6 border-t border-solid border-t-[#e1eaf3]"
              }
              key={group.id}
            >
              <Field
                label="Column title"
                value={group.title}
                onChange={(title) =>
                  update(
                    "footer",
                    "groups",
                    draft.footer.groups.map((g, i) =>
                      i === index ? { ...g, title } : g,
                    ),
                  )
                }
              />
              <CollectionEditor
                title="Column links"
                items={group.links}
                onChange={(links) =>
                  update(
                    "footer",
                    "groups",
                    draft.footer.groups.map((g, i) =>
                      i === index ? { ...g, links } : g,
                    ),
                  )
                }
                max={20}
                createItem={linkItem}
                fields={linkFields}
              />
              <button
                type="button"
                className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] delete-button text-[12px] text-[#be4852]`}
                onClick={() =>
                  update(
                    "footer",
                    "groups",
                    draft.footer.groups.filter((_, i) => i !== index),
                  )
                }
              >
                Remove column
              </button>
            </div>
          ))}
        </>
      )}
      {section === "Pages" && (
        <>
          <div
            className={`admin-page-picker grid [grid-template-columns:1fr_1fr_auto] items-start gap-[15px] mb-[22px]
max-[761px]:[grid-template-columns:1fr] min-[761px]:max-[1101px]:[grid-template-columns:1fr_1fr]
[&_>_.button]:mt-[23px] max-[1101px]:[&_>_.button]:mt-0 max-[761px]:[&_>_.button]:justify-self-start`}
          >
            <Field
              label="Edit page"
              type="select"
              options={Object.keys(draft.pages)}
              value={pageSlug}
              onChange={setPageSlug}
            />
            <Field
              label="New page slug"
              value={newSlug}
              onChange={setNewSlug}
              help="Example: contact-us"
            />
            <button
              type="button"
              className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 border border-solid
rounded-[9px] font-bold [transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-2px)]
hover:shadow-[0_6px_18px_#075dcb35] button-outline bg-white bg-none text-brand border-[#c7dbf6] shadow-none
button-small py-[11px] px-4.5 min-h-[42px] text-[13px]`}
              onClick={createPage}
            >
              Create page
            </button>
          </div>
          {currentPage && (
            <>
              <div
                className={`admin-section-heading flex items-center justify-between gap-[15px] mt-[22px] mx-0 mb-[17px]
max-[761px]:items-start [&_h3]:text-[18px] [&_h3]:tracking-[-0.3px] max-[761px]:[&_h3]:text-[16px]
max-[761px]:[&_h3]:leading-[1.6] [&_p]:text-[11px] [&_p]:text-[#8b9db0] [&_p]:mt-1.5
max-[761px]:[&_.button]:text-[11px] max-[761px]:[&_.button]:py-2 max-[761px]:[&_.button]:px-[11px]
max-[761px]:[&_.button]:min-h-[35px]`}
              >
                <p
                  className={
                    "admin-muted text-[#8497ad] text-[13px] leading-[1.8] mt-2 mx-0 mb-[22px]"
                  }
                >
                  Page path: /{pageSlug}
                </p>
                <button
                  type="button"
                  className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer border-0
bg-transparent bg-none disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] delete-button text-[12px] text-[#be4852]`}
                  onClick={() => {
                    const pages = { ...draft.pages },
                      seoPages = { ...draft.seo.pages };
                    delete pages[pageSlug];
                    delete seoPages["/" + pageSlug];
                    setDraft((d) => ({
                      ...d,
                      pages,
                      seo: { ...d.seo, pages: seoPages },
                    }));
                    setPageSlug(Object.keys(pages)[0] || "");
                  }}
                >
                  Remove page
                </button>
              </div>
              <div
                className={
                  "admin-fields-grid grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[18px_20px] max-[761px]:[grid-template-columns:1fr] max-[1101px]:gap-4"
                }
              >
                <Field
                  label="Page title"
                  value={currentPage.title}
                  onChange={(title) => setPage({ ...currentPage, title })}
                />
                <Field
                  label="Published"
                  type="checkbox"
                  value={currentPage.published}
                  onChange={(published) =>
                    setPage({ ...currentPage, published })
                  }
                />
                <Field
                  label="Introduction"
                  type="textarea"
                  value={currentPage.intro}
                  onChange={(intro) => setPage({ ...currentPage, intro })}
                />
              </div>
              <CollectionEditor
                title="Page sections"
                items={currentPage.sections}
                onChange={(sections) => setPage({ ...currentPage, sections })}
                createItem={() => ({ title: "New section", body: "" })}
                fields={[
                  { key: "title", label: "Section heading" },
                  { key: "body", label: "Text", type: "textarea" },
                ]}
              />
            </>
          )}
        </>
      )}
      {section === "SEO" && (
        <>
          <div
            className={
              "admin-fields-grid grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[18px_20px] max-[761px]:[grid-template-columns:1fr] max-[1101px]:gap-4"
            }
          >
            <Field
              label="Default browser title"
              value={draft.seo.defaultTitle}
              onChange={(value) => update("seo", "defaultTitle", value)}
            />
            <Field
              label="Default description"
              type="textarea"
              value={draft.seo.description}
              onChange={(value) => update("seo", "description", value)}
            />
            <Field
              label="Default social preview image"
              type="image"
              value={draft.seo.socialImage}
              onChange={(value) => update("seo", "socialImage", value)}
            />
            <Field
              label="Allow search engines to index the website"
              type="checkbox"
              value={draft.seo.indexable}
              onChange={(value) => update("seo", "indexable", value)}
            />
          </div>
          <h3
            className={
              "font-display font-[750] admin-subtitle text-[17px] tracking-[-0.2px] mt-7 mx-0 mb-5 max-[761px]:text-[16px] max-[761px]:mt-[23px] max-[761px]:mb-[17px]"
            }
          >
            Page-specific metadata
          </h3>
          {[
            "/",
            "/properties",
            ...Object.keys(draft.pages).map((slug) => "/" + slug),
          ].map((route) => {
            const entry = draft.seo.pages[route] || {
              title: "",
              description: "",
              indexable: true,
            };
            const change = (key, value) =>
              update("seo", "pages", {
                ...draft.seo.pages,
                [route]: { ...entry, [key]: value },
              });
            return (
              <div
                className={`admin-content-item border border-solid border-[#e2eaf3] bg-[#fbfdff] bg-none rounded-[10px] p-[19px] mb-[17px]
min-w-0 max-[761px]:py-[15px] max-[761px]:px-3 [&_h4]:text-[15px] [&_h4]:mb-[15px] [&_h4]:font-[650]`}
                key={route}
              >
                <h4 className={"m-0"}>{route}</h4>
                <div
                  className={
                    "admin-fields-grid grid [grid-template-columns:repeat(2,_minmax(0,_1fr))] gap-[18px_20px] max-[761px]:[grid-template-columns:1fr] max-[1101px]:gap-4"
                  }
                >
                  <Field
                    label="SEO title"
                    value={entry.title}
                    onChange={(value) => change("title", value)}
                  />
                  <Field
                    label="SEO description"
                    type="textarea"
                    value={entry.description}
                    onChange={(value) => change("description", value)}
                  />
                  <Field
                    label="Index this page"
                    type="checkbox"
                    value={entry.indexable}
                    onChange={(value) => change("indexable", value)}
                  />
                </div>
              </div>
            );
          })}
        </>
      )}
      {section === "Property Options" && (
        <>
          <Field
            label="Property types (one per line)"
            type="textarea"
            value={draft.catalogs.propertyTypes.join("\n")}
            onChange={(value) => {
              const types = value.split("\n");
              setDraft((d) => ({
                ...d,
                catalogs: { ...d.catalogs, propertyTypes: types },
                home: {
                  ...d.home,
                  featuredCategories: d.home.featuredCategories.filter((type) =>
                    types.includes(type),
                  ),
                },
              }));
            }}
          />
          <CollectionEditor
            title="Available facilities"
            items={draft.catalogs.facilities}
            onChange={(value) => update("catalogs", "facilities", value)}
            max={80}
            createItem={() => ({ name: "New facility", icon: "check" })}
            fields={[
              { key: "name", label: "Facility name" },
              {
                key: "icon",
                label: "Icon",
                type: "select",
                options: [
                  "check",
                  "home",
                  "pool",
                  "gym",
                  "tree",
                  "play",
                  "building",
                  "shield",
                  "people",
                  "road",
                ],
              },
            ]}
          />
          <CollectionEditor
            title="Nearby place categories"
            items={draft.catalogs.locationCategories}
            onChange={(value) =>
              update("catalogs", "locationCategories", value)
            }
            max={40}
            createItem={() => ({ name: "New category", icon: "pin" })}
            fields={[
              { key: "name", label: "Category name" },
              {
                key: "icon",
                label: "Icon",
                type: "select",
                options: [
                  "pin",
                  "hospital",
                  "school",
                  "shop",
                  "train",
                  "plane",
                  "road",
                  "tree",
                  "home",
                ],
              },
            ]}
          />
        </>
      )}
      <div
        className={`admin-editor-bottom flex justify-end gap-3 pt-6 mt-[22px] border-t border-solid border-t-[#e8eef5]
max-[761px]:gap-[9px] max-[761px]:flex-wrap [&_.button]:text-[12px] max-[761px]:[&_.button]:text-[11px]
max-[761px]:[&_.button]:min-h-10 max-[761px]:[&_.button]:py-2.5 max-[761px]:[&_.button]:px-[13px]`}
      >
        <button
          type="button"
          className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 border border-solid
rounded-[9px] text-[14px] font-bold min-h-12 py-[13px] px-[23px] [transition:transform_0.2s,_box-shadow_0.2s]
hover:[transform:translateY(-2px)] hover:shadow-[0_6px_18px_#075dcb35] button-outline bg-white bg-none
text-brand border-[#c7dbf6] shadow-none`}
          onClick={() => {
            setDraft(copy(site));
            setError("");
          }}
        >
          Reset unsaved changes
        </button>
        <button
          className={`m-0 [-webkit-tap-highlight-color:transparent] [touch-action:manipulation] cursor-pointer
disabled:opacity-[0.65] disabled:cursor-wait focus-visible:[outline:3px_solid_#51a6ff]
focus-visible:[outline-offset:4px] button inline-flex items-center justify-center gap-2.5 bg-transparent
bg-[linear-gradient(150deg,_#087df4,_#0056cf_70%,_#00469d)] border border-solid border-transparent
rounded-[9px] text-white text-[14px] font-bold min-h-12 py-[13px] px-[23px] shadow-[0_5px_13px_#075dcb18]
[transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-2px)]
hover:shadow-[0_6px_18px_#075dcb35]`}
          disabled={saving}
        >
          {saving ? "Saving..." : "Save changes"}
        </button>
      </div>
    </form>
  );
}
