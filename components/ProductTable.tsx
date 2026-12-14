
import type { IProduct } from "@/types/product";

interface ProductTableProps {
  products: IProduct[];
}

export default function ProductTable({ products }: ProductTableProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex flex-col gap-2 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#252927]">
            Product Inventory
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            A list of products currently in your inventory.
          </p>
        </div>

        <span className="text-sm text-gray-500">
          {products.length} products
        </span>
      </div>

      {products.length === 0 ? (
        <div className="p-10 text-center">
          <p className="font-semibold text-gray-700">
            No products found
          </p>
          <p className="mt-1 text-sm text-gray-500">
            Add your first product to get started.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-[#F7F6F2] text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Product</th>
                <th className="px-5 py-4 font-semibold">SKU</th>
                <th className="px-5 py-4 font-semibold">Price</th>
                <th className="px-5 py-4 font-semibold">Stock</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {products.map((product) => {
                const isLowStock = product.stock < 5;

                return (
                  <tr
                    key={product._id}
                    className="transition hover:bg-gray-50"
                  >
                    <td className="px-5 py-4 font-semibold text-[#252927]">
                      {product.name}
                    </td>

                    <td className="px-5 py-4 text-gray-500">
                      {product.sku}
                    </td>

                    <td className="px-5 py-4 font-medium text-gray-700">
                      ₹{product.price.toLocaleString("en-IN")}
                    </td>

                    <td className="px-5 py-4 font-medium text-gray-700">
                      {product.stock}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          isLowStock
                            ? "bg-[#FCE6DE] text-[#B9543C]"
                            : "bg-[#E8F0EC] text-[#23483F]"
                        }`}
                      >
                        {isLowStock ? "Low Stock" : "In Stock"}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
