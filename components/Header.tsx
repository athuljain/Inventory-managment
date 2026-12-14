
interface HeaderProps {
  productCount: number;
}

export default function Header({ productCount }: HeaderProps) {
  return (
    <header className="flex flex-col gap-4 border-b border-gray-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-sm text-gray-500">
          Workspace / Overview
        </p>

        <h2 className="mt-1 text-2xl font-bold text-[#252927] sm:text-3xl">
          Inventory Overview
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          Manage and monitor your products in one place.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <div className="rounded-xl border border-gray-200 bg-white px-4 py-2">
          <p className="text-xs text-gray-500">Total products</p>
          <p className="text-lg font-bold text-[#23483F]">
            {productCount}
          </p>
        </div>

        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FCE6DE] font-bold text-[#B9543C]">
          AJ
        </div>
      </div>
    </header>
  );
}
