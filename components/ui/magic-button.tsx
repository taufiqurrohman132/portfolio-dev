import { cn } from "@/lib/utils";

type MagicButtonProps = {
  title: string;
  icon?: React.ReactNode;
  position?: "left" | "right";
  handleClick?: () => void;
  otherClasses?: string;
  asChild?: boolean;
};

export const MagicButton = ({
  title,
  icon,
  position,
  handleClick,
  otherClasses,
  asChild = false,
}: MagicButtonProps) => {
  return (
    <button
      type="button"
      className={cn(
        "group relative isolate inline-flex h-12 w-full max-w-full overflow-hidden rounded-full p-px text-center shadow-[0_10px_26px_-8px_rgba(112,66,248,0.45)] transition-shadow duration-300 hover:shadow-[0_14px_34px_-6px_rgba(37,99,235,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f7ff] dark:focus-visible:ring-offset-[#030014] md:w-60",
        !asChild && ""
      )}
      onClick={handleClick}
      tabIndex={asChild ? -1 : undefined}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[-1000%] z-0 animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]"
      />
      <span
        className={cn(
          "btn-luxury-sheen btn-luxury-sheen-inverted relative z-10 inline-flex h-full w-full min-w-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-black px-7 text-sm font-semibold text-white backdrop-blur-3xl transition-colors duration-300 group-hover:bg-[#071126] dark:bg-white dark:text-slate-950 dark:group-hover:bg-blue-50",
          otherClasses
        )}
      >
        {position === "left" && icon && (
          <span className="shrink-0">{icon}</span>
        )}
        <span className="min-w-0 truncate">{title}</span>
        {position === "right" && icon && (
          <span className="shrink-0">{icon}</span>
        )}
      </span>
    </button>
  );
};
