import { cn } from "@/lib/utils";

type GooglePlayColorIconProps = {
  className?: string;
};

/** Multi-color Google Play triangle icon for dark Play Store badges and CTAs. */
export const GooglePlayColorIcon = ({ className }: GooglePlayColorIconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={cn("h-4 w-4 shrink-0", className)}
  >
    <path
      d="M3.61 1.814L13.793 12 3.61 22.186a1.78 1.78 0 0 1-.47-1.22V3.034c0-.465.174-.9.47-1.22z"
      fill="#4285F4"
    />
    <path
      d="M17.204 8.589L13.793 12l3.411 3.411 3.854-2.195c.72-.41.72-1.452 0-1.862l-3.854-2.765z"
      fill="#FBBC05"
    />
    <path
      d="M3.61 22.186L13.793 12l3.411 3.411-12.14 6.915c-.553.315-1.17.2-1.454-.14z"
      fill="#EA4335"
    />
    <path
      d="M17.204 8.589L5.064 1.674c-.553-.315-1.17-.2-1.454.14L13.793 12l3.411-3.411z"
      fill="#34A853"
    />
  </svg>
);
