import type { SVGProps } from "react";

export function CoffeeBeanIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Z" />
      <path d="M12 2c-3.12 0-5.88 2.5-5.88 5.62S9 12.38 12 12.38s5.88-2.5 5.88-5.63S15.12 2 12 2Z" opacity="0.5"/>
      <path d="M4.93 4.93c-2.08 2.08-3.32 4.93-3.32 7.07 0 5.52 4.48 10 10 10s10-4.48 10-10c0-2.14-1.24-5-3.32-7.07" />
    </svg>
  );
}
