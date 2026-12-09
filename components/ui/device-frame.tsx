import { cn } from "@/lib/utils";

/**
 * Smartphone mockup frame (bezel + dynamic island + side buttons).
 * Width is overridable via `className`.
 */
export const PhoneFrame = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={cn(
      "relative w-[180px] rounded-[2.4rem] border border-white/25 bg-gradient-to-b from-[#8b9099] via-[#656a73] to-[#474b52] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.55)] sm:w-[200px]",
      className
    )}
  >
    {/* Side buttons */}
    <span
      aria-hidden
      className="absolute -left-[3px] top-20 h-8 w-[3px] rounded-l bg-white/20"
    />
    <span
      aria-hidden
      className="absolute -left-[3px] top-32 h-8 w-[3px] rounded-l bg-white/20"
    />
    <span
      aria-hidden
      className="absolute -right-[3px] top-28 h-12 w-[3px] rounded-r bg-white/20"
    />

    {/* Screen */}
    <div className="relative aspect-[9/19] overflow-hidden rounded-[1.9rem] border border-white/10 bg-[#0c0a1f]">
      {children}
      {/* Dynamic island */}
      <span
        aria-hidden
        className="absolute left-1/2 top-2 z-20 h-3.5 w-16 -translate-x-1/2 rounded-full bg-black shadow-inner"
      />
      {/* Home indicator */}
      <span
        aria-hidden
        className="absolute bottom-1.5 left-1/2 z-20 h-1 w-20 -translate-x-1/2 rounded-full bg-white/40"
      />
    </div>
  </div>
);

/**
 * Laptop mockup frame in silver MacBook style (aluminum lid + keyboard base).
 */
export const LaptopFrame = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("w-full", className)}>
    {/* Screen lid — silver aluminum */}
    <div className="relative rounded-t-2xl border border-[#b4b7be] bg-gradient-to-b from-[#f2f3f5] via-[#dcdde1] to-[#c5c8ce] p-1.5 pb-2.5 shadow-[0_24px_60px_rgba(0,0,0,0.5)] sm:p-2.5 sm:pb-4">
      {/* Webcam */}
      <span
        aria-hidden
        className="absolute left-1/2 top-1 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-black/45"
      />
      {/* Screen with black bezel */}
      <div className="relative aspect-video overflow-hidden rounded-md border border-black/70 bg-[#0c0a1f]">
        {children}
      </div>
    </div>

    {/* Keyboard base — silver */}
    <div className="relative -mx-[1.5%] h-2 rounded-b-xl border-x border-b border-[#a4a7ae] bg-gradient-to-b from-[#e6e7ea] to-[#b7bac1] shadow-[0_10px_24px_rgba(0,0,0,0.45)] sm:h-3.5">
      {/* Finger groove */}
      <span
        aria-hidden
        className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 rounded-b-md bg-black/25 sm:h-1.5 sm:w-24"
      />
    </div>
  </div>
);

/**
 * Modern landscape tablet mockup frame (sleek silver aluminum rim, balanced black
 * glass bezel, subtle corner bumpers, and blue-purple ambient glow).
 */
export const TabletFrame = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("relative isolate mx-auto w-full max-w-5xl px-1 py-1 sm:px-2 sm:py-2", className)}>
    {/* Blue-purple gradient ambient shadow behind the tablet */}
    <div
      aria-hidden
      className="pointer-events-none absolute -inset-2 z-0 rounded-[2.6rem] bg-gradient-to-r from-blue-600/55 via-indigo-500/45 to-purple-600/55 opacity-90 blur-2xl sm:-inset-5 sm:blur-3xl"
    />

    {/* Silver aluminum outer frame */}
    <div className="relative z-10 rounded-[1.8rem] border border-white/60 bg-gradient-to-b from-[#f3f5f8] via-[#d2d6de] to-[#9aa0ac] p-[4px] shadow-[0_28px_80px_rgba(0,0,0,0.85),0_0_55px_rgba(59,130,246,0.28),0_0_75px_rgba(147,51,234,0.28)] ring-1 ring-black/25 sm:rounded-[2.4rem] sm:p-[6px]">
      {/* Subtle corner bumpers (4 corners) */}
      <span
        aria-hidden
        className="pointer-events-none absolute -left-[3px] -top-[3px] z-0 h-8 w-8 rounded-tl-[1.6rem] border-l-2 border-t-2 border-white/80 bg-gradient-to-br from-[#f8fafc] via-[#aeb5c2] to-[#1f2937] sm:-left-1 sm:-top-1 sm:h-11 sm:w-11 sm:rounded-tl-[2.1rem]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-[3px] -top-[3px] z-0 h-8 w-8 rounded-tr-[1.6rem] border-r-2 border-t-2 border-white/80 bg-gradient-to-bl from-[#f8fafc] via-[#aeb5c2] to-[#1f2937] sm:-right-1 sm:-top-1 sm:h-11 sm:w-11 sm:rounded-tr-[2.1rem]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-[3px] -left-[3px] z-0 h-8 w-8 rounded-bl-[1.6rem] border-b-2 border-l-2 border-[#d1d5db]/75 bg-gradient-to-tr from-[#e2e8f0] via-[#7c8492] to-[#111827] sm:-bottom-1 sm:-left-1 sm:h-11 sm:w-11 sm:rounded-bl-[2.1rem]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-[3px] -right-[3px] z-0 h-8 w-8 rounded-br-[1.6rem] border-b-2 border-r-2 border-[#d1d5db]/75 bg-gradient-to-tl from-[#e2e8f0] via-[#7c8492] to-[#111827] sm:-bottom-1 sm:-right-1 sm:h-11 sm:w-11 sm:rounded-br-[2.1rem]"
      />

      {/* Side hardware buttons */}
      <span
        aria-hidden
        className="absolute -top-[3px] right-14 h-[3px] w-10 rounded-t-sm bg-gradient-to-b from-[#ffffff] to-[#b5bac4] sm:right-24 sm:w-14"
      />
      <span
        aria-hidden
        className="absolute -top-[3px] right-28 h-[3px] w-7 rounded-t-sm bg-gradient-to-b from-[#ffffff] to-[#b5bac4] sm:right-44 sm:w-9"
      />
      <span
        aria-hidden
        className="absolute -right-[3px] top-14 h-10 w-[3px] rounded-r-sm bg-gradient-to-r from-[#e5e7eb] to-[#9ca3af] sm:top-20 sm:h-14"
      />

      {/* Black glass bezel */}
      <div className="relative rounded-[1.5rem] border border-black bg-gradient-to-b from-[#191b22] via-[#0b0c10] to-[#06070a] p-2.5 shadow-[inset_0_1px_2px_rgba(255,255,255,0.12)] sm:rounded-[2rem] sm:p-4">
        {/* Front camera dot */}
        <span
          aria-hidden
          className="absolute left-1/2 top-1 z-20 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#111827] ring-1 ring-white/20 sm:top-1.5 sm:h-2 sm:w-2"
        />

        {/* Display area */}
        <div className="relative overflow-hidden rounded-[0.95rem] border border-white/10 bg-black sm:rounded-[1.3rem]">
          {children}
        </div>
      </div>
    </div>
  </div>
);
