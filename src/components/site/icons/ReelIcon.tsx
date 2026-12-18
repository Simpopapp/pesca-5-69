import { cn } from "@/lib/utils";

/** Carretel de linha. */
export function ReelIcon({ className }: { className?: string | undefined }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-5 w-5", className)}
    >
      <circle cx="16" cy="16" r="10" />
      <circle cx="16" cy="16" r="3.2" />
      <path d="M16 6v6.8M16 19.2V26M6 16h6.8M19.2 16H26" />
    </svg>
  );
}
