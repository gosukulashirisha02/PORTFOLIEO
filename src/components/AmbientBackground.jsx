export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural grid */}
      <div className="ambient-grid absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_15%,#000_55%,transparent_100%)]" />

      {/* Top-left violet/indigo ambient glow */}
      <div className="absolute -top-40 -left-32 h-[34rem] w-[34rem] rounded-full bg-indigo-500/18 blur-[120px] dark:bg-indigo-600/20" />

      {/* Top-right cyan/blue ambient glow */}
      <div className="absolute top-10 -right-32 h-[28rem] w-[28rem] rounded-full bg-sky-400/16 blur-[110px] dark:bg-sky-500/14" />

      {/* Mid-page purple glow */}
      <div className="absolute top-[42%] left-1/2 h-[30rem] w-[42rem] -translate-x-1/2 rounded-full bg-purple-500/10 blur-[140px] dark:bg-purple-600/12" />

      {/* Bottom ambient glow */}
      <div className="absolute -bottom-32 right-1/4 h-[26rem] w-[26rem] rounded-full bg-indigo-500/12 blur-[120px] dark:bg-blue-600/14" />
    </div>
  )
}
