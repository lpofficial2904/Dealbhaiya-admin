import AdminProvider from "../context/AdminProvider";
import "../styles/tailwind.css";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "DealBhaiya Administration",
  robots: { index: false, follow: false },
  icons: { icon: "/websitemianlogo.png" },
};
export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0065e8",
};

export default async function AdminLayout({ children }) {
  let site = null;
  try {
    const response = await fetch(
      `${process.env.API_ORIGIN || "https://api.dealbhaiya.com"}/api/site`,
      { cache: "no-store", signal: AbortSignal.timeout(10000) },
    );
    if (response.ok) site = (await response.json()).site;
  } catch {
    /* The provider offers a retry state when the API is unavailable. */
  }
  return (
    <html
      lang="en"
      className={`leading-[1.5] [-webkit-text-size-adjust:100%] scroll-smooth scroll-pt-[100px] motion-reduce:[&_*]:scroll-auto!
motion-reduce:[&_*]:[transition:none]! motion-reduce:[&_*]:animate-none!
motion-reduce:[&_*:before]:scroll-auto! motion-reduce:[&_*:before]:[transition:none]!
motion-reduce:[&_*:before]:animate-none! motion-reduce:[&_*:after]:scroll-auto!
motion-reduce:[&_*:after]:[transition:none]! motion-reduce:[&_*:after]:animate-none!`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=Manrope:wght@400;500;600;650;700;750;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`font-body text-[#10213d] bg-white bg-none [font-synthesis:none] font-normal m-0
max-[721px]:pb-[calc(70px_+_env(safe-area-inset-bottom,_0px))] max-[761px]:[&:has(.admin-shell)]:pb-0
max-[761px]:[&:has(.admin-access)]:pb-0`}
      >
        <AdminProvider
          initialSite={site}
          websiteUrl={process.env.WEBSITE_URL || "http://localhost:5173"}
        >
          {children}
        </AdminProvider>
      </body>
    </html>
  );
}
