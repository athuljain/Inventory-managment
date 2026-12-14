
interface StatsCardsProps {
  totalProducts: number;
  totalStock: number;
  lowStock: number;
  inventoryValue: number;
}

export default function StatsCards({
  totalProducts,
  totalStock,
  lowStock,
  inventoryValue,
}: StatsCardsProps) {
  const stats = [
    {
      title: "Total Products",
      value: totalProducts,
      description: "Products in your inventory",
      icon: "▦",
      color: "bg-[#E8F0EC] text-[#23483F]",
    },
    {
      title: "Total Stock",
      value: totalStock,
      description: "Units currently available",
      icon: "▤",
      color: "bg-[#E9EFFB] text-[#4566A5]",
    },
    {
      title: "Low Stock Items",
      value: lowStock,
      description: "Products with stock below 5",
      icon: "!",
      color: "bg-[#FCE6DE] text-[#B9543C]",
    },
    {
      title: "Inventory Value",
      value: `₹${inventoryValue.toLocaleString("en-IN")}`,
      description: "Total value of available stock",
      icon: "₹",
      color: "bg-[#F7F0D9] text-[#947522]",
    },
  ];

  return (
    <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-500">
              {stat.title}
            </p>

            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl font-bold ${stat.color}`}
            >
              {stat.icon}
            </span>
          </div>

          <h3 className="mt-4 text-2xl font-bold text-[#252927]">
            {stat.value}
          </h3>

          <p className="mt-1 text-xs text-gray-500">
            {stat.description}
          </p>
        </div>
      ))}
    </section>
  );
}
