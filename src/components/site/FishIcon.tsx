import { cn } from "@/lib/utils";

/** Silhueta de peixe desenhada à mão, usada em rótulos e divisores. */
export function FishIcon({ className }: { className?: string | undefined }) {
  return (
    <svg
      viewBox="0 0 64 32"
      fill="none"
      aria-hidden
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-4 w-auto", className)}
    >
      <path
        d="M3 16c8-9 21-13 33-9 6 2 10 5 12 9-2 4-6 7-12 9-12 4-25 0-33-9Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M48 16c4-4 9-6 13-7-2 3-2 11 0 14-4-1-9-3-13-7Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="13" r="1.5" fill="currentColor" />
      <path
        d="M24 9c2 4 2 10 0 14M32 8c2 5 2 11 0 16"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.6"
      />
    </svg>
  );
}
