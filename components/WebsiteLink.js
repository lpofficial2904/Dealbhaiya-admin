import { cn } from "../lib/cn";
import useAdmin from "../hooks/useAdmin";

export default function WebsiteLink({ href = "/", children, ...props }) {
  const { websiteUrl } = useAdmin();
  return (
    <a
      {...props}
      href={new URL(href, websiteUrl).href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "[-webkit-tap-highlight-color:transparent] [touch-action:manipulation] text-inherit no-underline focus-visible:[outline:3px_solid_#51a6ff] focus-visible:[outline-offset:4px]",
        props.className,
      )}
    >
      {children}
    </a>
  );
}
