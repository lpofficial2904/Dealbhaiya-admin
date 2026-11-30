import Link from "next/link";

export default function PageNotFound() {
  return (
    <main
      className={`admin-access w-[min(430px,_calc(100%_-_36px))] my-[8vh] mx-auto p-[30px] bg-white bg-none border border-solid
border-[#dde9f4] rounded-[16px] shadow-[0_12px_45px_#14436e14] max-[761px]:my-[6vh] max-[761px]:p-[25px]
[&_>_.brand]:mt-0 [&_>_.brand]:mx-auto [&_>_.brand]:mb-[25px] [&_>_.brand]:max-w-full [&_.brand-logo]:w-[240px]
[&_.brand-logo]:max-w-full [&_.brand-logo]:h-auto max-[761px]:[&_.brand-logo]:w-[220px] [&_h1]:text-[27px]
[&_h1]:tracking-[-0.7px] max-[761px]:[&_h1]:text-[25px] [&_>_p]:text-[14px] [&_>_p]:text-[#7b8ea4] [&_>_p]:mt-3
[&_>_.text-link]:mt-[22px] [&_>_.text-link]:text-[13px] [&_.button]:w-full [&_.button]:mt-1.5`}
    >
      <h1 className={"m-0 font-display tracking-[-0.045em] font-extrabold"}>
        Page not found
      </h1>
      <Link
        href="/admin"
        className={`button inline-flex items-center justify-center gap-2.5 bg-transparent
bg-[linear-gradient(150deg,_#087df4,_#0056cf_70%,_#00469d)] border border-solid border-transparent
rounded-[9px] text-white text-[14px] font-bold min-h-12 py-[13px] px-[23px] shadow-[0_5px_13px_#075dcb18]
[transition:transform_0.2s,_box-shadow_0.2s] hover:[transform:translateY(-2px)]
hover:shadow-[0_6px_18px_#075dcb35]`}
      >
        Open administration
      </Link>
    </main>
  );
}
