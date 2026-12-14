
import type { IProduct } from "@/types/product";

interface ProductTableProps {
  products: IProduct[];
  onEdit: (product: IProduct) => void;
  onDelete: (product: IProduct) => void;
  onStockChange: (
    product: IProduct,
    direction: "increase" | "decrease"
  ) => void;
  deletingId: string | null;
  updatingStockId: string | null;
  searchTerm: string;
  stockFilter: "all" | "low";
}

export default function ProductTable({
  products,
  onEdit,
  onDelete,
  onStockChange,
  deletingId,
  updatingStockId,
  searchTerm,
  stockFilter,
}: ProductTableProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
      <div className="flex flex-col gap-4 border-b border-gray-100 p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-bold text-[#252927]">
            Product Inventory
          </h3>
          <p className="mt-1 text-sm text-gray-500">
            Search, filter and manage your products.
          </p>
        </div>

        <span className="text-sm text-gray-500">
          {products.length} matching products
        </span>
      </div>

      {products.length === 0 ? (
        <div className="p-10 text-center">
          <p className="font-semibold text-gray-700">
            No products found
          </p>
          <p className="mt-1 text-sm text-gray-500">
            {searchTerm || stockFilter === "low"
              ? "Try changing your search or filter."
              : "Add your first product to get started."}
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left text-sm">
            <thead className="bg-[#F7F6F2] text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4 font-semibold">Product</th>
                <th className="px-5 py-4 font-semibold">SKU</th>
                <th className="px-5 py-4 font-semibold">Price</th>
                <th className="px-5 py-4 font-semibold">Stock</th>
                <th className="px-5 py-4 font-semibold">Adjust Stock</th>
                <th className="px-5 py-4 font-semibold">Status</th>
                <th className="px-5 py-4 font-semibold">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {products.map((product) => {
                const isLowStock = product.stock < 5;
                const isDeleting = deletingId === product._id;
                const isUpdatingStock =
                  updatingStockId === product._id;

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

                    <td className="px-5 py-4 font-bold text-[#252927]">
                      {product.stock}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onStockChange(product, "decrease")
                          }
                          disabled={
                            isUpdatingStock || product.stock === 0
                          }
                          aria-label={`Decrease stock for ${product.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 font-bold text-gray-700 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          −
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onStockChange(product, "increase")
                          }
                          disabled={isUpdatingStock}
                          aria-label={`Increase stock for ${product.name}`}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#23483F] font-bold text-white transition hover:bg-[#19372F] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          +
                        </button>

                        {isUpdatingStock && (
                          <span className="text-xs text-gray-400">
                            Updating...
                          </span>
                        )}
                      </div>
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

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onEdit(product)}
                          className="rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-[#23483F] transition hover:bg-[#E8F0EC]"
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => onDelete(product)}
                          disabled={isDeleting}
                          className="rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {isDeleting ? "Deleting..." : "Delete"}
                        </button>
                      </div>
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
