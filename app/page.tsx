
"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatsCards from "@/components/StatsCards";
import ProductTable from "@/components/ProductTable";
import ProductForm from "@/components/ProductForm";
import type { IProduct } from "@/types/product";

type StockFilter = "all" | "low";

export default function Home() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<IProduct | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingStockId, setUpdatingStockId] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [stockFilter, setStockFilter] = useState<StockFilter>("all");

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("/api/products");
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to fetch products");
      }

      setProducts(result.products as IProduct[]);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }, []);

 useEffect(() => {
  const timeoutId = setTimeout(() => {
    void fetchProducts();
  }, 0);

  return () => clearTimeout(timeoutId);
}, [fetchProducts]);

  // Search by product name or SKU, then apply the stock filter.
  const filteredProducts = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        product.sku.toLowerCase().includes(search);

      const matchesStock =
        stockFilter === "all" || product.stock < 5;

      return matchesSearch && matchesStock;
    });
  }, [products, searchTerm, stockFilter]);

  // Dashboard statistics always use all products, not filtered products.
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + product.stock,
    0
  );

  const lowStock = products.filter(
    (product) => product.stock < 5
  ).length;

  const inventoryValue = products.reduce(
    (total, product) => total + product.price * product.stock,
    0
  );

  function openCreateForm() {
    setEditingProduct(null);
    setShowForm(true);
    setActionError("");
  }

  function openEditForm(product: IProduct) {
    setEditingProduct(product);
    setShowForm(true);
    setActionError("");
  }

  function handleFormSuccess() {
    setShowForm(false);
    setEditingProduct(null);
    void fetchProducts();
  }

  async function handleDelete(product: IProduct) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) return;

    try {
      setDeletingId(product._id);
      setActionError("");

      const response = await fetch(`/api/products/${product._id}`, {
        method: "DELETE",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to delete product");
      }

      await fetchProducts();
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "Failed to delete product"
      );
    } finally {
      setDeletingId(null);
    }
  }

  async function handleStockChange(
    product: IProduct,
    direction: "increase" | "decrease"
  ) {
    try {
      setUpdatingStockId(product._id);
      setActionError("");

      const response = await fetch(
        `/api/products/${product._id}/stock`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            direction,
            quantity: 1,
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to update stock");
      }

      setProducts((currentProducts) =>
        currentProducts.map((item) =>
          item._id === product._id
            ? (result.product as IProduct)
            : item
        )
      );
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : "Failed to update stock"
      );
    } finally {
      setUpdatingStockId(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F6F2] md:flex">
      <Sidebar />

      <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <Header productCount={totalProducts} />

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={openCreateForm}
              className="rounded-xl bg-[#23483F] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#19372F]"
            >
              + Add Product
            </button>
          </div>

          {actionError && (
            <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {actionError}
            </div>
          )}

          {loading ? (
            <div className="rounded-2xl bg-white p-10 text-center text-gray-500">
              Loading inventory...
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
              <p className="font-semibold text-red-700">{error}</p>
              <button
                onClick={() => void fetchProducts()}
                className="mt-3 rounded-lg bg-[#23483F] px-4 py-2 text-sm font-semibold text-white"
              >
                Try again
              </button>
            </div>
          ) : (
            <>
              <StatsCards
                totalProducts={totalProducts}
                totalStock={totalStock}
                lowStock={lowStock}
                inventoryValue={inventoryValue}
              />

              {/* Search and Filter Controls */}
              <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="w-full lg:max-w-md">
                    <label
                      htmlFor="product-search"
                      className="mb-2 block text-sm font-semibold text-gray-700"
                    >
                      Search Products
                    </label>

                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                        ⌕
                      </span>

                      <input
                        id="product-search"
                        type="search"
                        value={searchTerm}
                        onChange={(event) =>
                          setSearchTerm(event.target.value)
                        }
                        placeholder="Search by product name or SKU..."
                        className="w-full rounded-xl border border-gray-200 bg-[#F7F6F2] py-3 pl-10 pr-10 text-sm outline-none transition focus:border-[#23483F] focus:ring-2 focus:ring-[#23483F]/10"
                      />

                      {searchTerm && (
                        <button
                          type="button"
                          onClick={() => setSearchTerm("")}
                          aria-label="Clear search"
                          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md px-2 py-1 text-gray-400 hover:bg-gray-200 hover:text-gray-700"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  </div>

                  <div>
                    <p className="mb-2 text-sm font-semibold text-gray-700">
                      Filter Products
                    </p>

                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setStockFilter("all")}
                        className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                          stockFilter === "all"
                            ? "bg-[#23483F] text-white"
                            : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        All Products ({totalProducts})
                      </button>

                      <button
                        type="button"
                        onClick={() => setStockFilter("low")}
                        className={`rounded-xl px-4 py-3 text-sm font-semibold transition ${
                          stockFilter === "low"
                            ? "bg-[#FCE6DE] text-[#B9543C]"
                            : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50"
                        }`}
                      >
                        Low Stock ({lowStock})
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-gray-100 pt-4">
                  <p className="text-sm text-gray-500">
                    Showing{" "}
                    <span className="font-semibold text-[#252927]">
                      {filteredProducts.length}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-[#252927]">
                      {totalProducts}
                    </span>{" "}
                    products
                  </p>

                  {(searchTerm || stockFilter !== "all") && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchTerm("");
                        setStockFilter("all");
                      }}
                      className="text-sm font-semibold text-[#23483F] hover:underline"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>
              </section>

              <ProductTable
                products={filteredProducts}
                onEdit={openEditForm}
                onDelete={handleDelete}
                onStockChange={handleStockChange}
                deletingId={deletingId}
                updatingStockId={updatingStockId}
                searchTerm={searchTerm}
                stockFilter={stockFilter}
              />
            </>
          )}
        </div>
      </div>

      {showForm && (
        <ProductForm
          key={editingProduct?._id ?? "new-product"}
          initialProduct={editingProduct}
          onSuccess={handleFormSuccess}
          onCancel={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
        />
      )}
    </main>
  );
}
