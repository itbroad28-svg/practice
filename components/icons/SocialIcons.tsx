import type { SVGProps } from "react";

export function TikTokIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M16.6 5.82c-.75-.83-1.17-1.9-1.17-3.02h-3.06v13.5a2.7 2.7 0 1 1-2.02-2.61v-3.1a5.76 5.76 0 1 0 5.08 5.72V9.68a7.63 7.63 0 0 0 4.47 1.43V8.06c-1.2 0-2.32-.4-3.3-1.24-.35-.3-.7-.63-1-1z" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M13.5 21v-7.6h2.55l.38-2.96h-2.93V8.55c0-.86.24-1.44 1.47-1.44h1.57V4.46C16.28 4.4 15.36 4.32 14.3 4.32c-2.22 0-3.74 1.36-3.74 3.85v2.27H8v2.96h2.56V21h2.94z" />
    </svg>
  );
}

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...props}>
      <rect x={3.5} y={3.5} width={17} height={17} rx={5} />
      <circle cx={12} cy={12} r={4.2} />
      <circle cx={17.2} cy={6.8} r={1.1} fill="currentColor" stroke="none" />
    </svg>
  );
}
