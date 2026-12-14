
"use client";

export default function Sidebar() {
  return (
    <aside className="w-full border-b border-gray-200 bg-[#23483F] text-white md:min-h-screen md:w-64 md:border-b-0 md:border-r md:border-white/10">
      <div className="p-6">
        <h1 className="text-2xl font-bold tracking-tight">
          Stock<span className="text-[#F27D5B]">Flow</span>
        </h1>
        <p className="mt-1 text-xs text-white/60">
          Inventory Management
        </p>
      </div>

      <nav className="flex gap-2 overflow-x-auto px-4 pb-4 md:flex-col">
        <a
          href="/"
          className="flex shrink-0 items-center gap-3 rounded-xl bg-white/15 px-4 py-3 text-sm font-medium"
        >
          <span>▦</span>
          Dashboard
        </a>

        <a
          href="/"
          className="flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <span>▤</span>
          Products
        </a>

        <div className="mt-6 hidden px-4 text-xs font-semibold uppercase tracking-wider text-white/40 md:block">
          Workspace
        </div>

        <div className="hidden items-center gap-3 px-4 py-3 text-sm text-white/50 md:flex">
          <span>⚙</span>
          Settings
        </div>
      </nav>

      <div className="hidden p-4 md:absolute md:bottom-0 md:block md:w-64">
        <div className="rounded-xl bg-white/10 p-4">
          <p className="text-sm font-semibold">StockFlow</p>
          <p className="mt-1 text-xs text-white/60">
            Inventory made simple.
          </p>
        </div>
      </div>
    </aside>
  );
}
