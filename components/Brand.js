import useAdmin from "../hooks/useAdmin";

export default function Brand() {
  const { site, websiteUrl } = useAdmin();
  return (
    <a
      href={websiteUrl}
      className={`[-webkit-tap-highlight-color:transparent] [touch-action:manipulation] text-inherit no-underline
focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px] brand flex items-center gap-[9px]
w-max shrink-0 max-[381px]:gap-[7px]`}
      aria-label={`${site.brand.name} website`}
    >
      <img
        className={
          "max-w-full brand-logo block w-[260px] h-auto object-contain [object-position:left_center] shrink-0"
        }
        src={site.brand.logoUrl || "/websitemianlogo.png"}
        alt={site.brand.name}
        width="300"
        height="98"
      />
    </a>
  );
}
