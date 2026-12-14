
"use client";

import { useCallback, useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatsCards from "@/components/StatsCards";
import ProductTable from "@/components/ProductTable";
import ProductForm from "@/components/ProductForm";
import type { IProduct } from "@/types/product";

export default function Home() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<IProduct | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingStockId, setUpdatingStockId] = useState<string | null>(null);
  const [actionError, setActionError] = useState("");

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
    void fetchProducts();
  }, [fetchProducts]);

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

  // Increase or decrease stock by one unit.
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

      // Update the changed product without reloading the whole dashboard.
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

          <div className="flex justify-end">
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

              <ProductTable
                products={products}
                onEdit={openEditForm}
                onDelete={handleDelete}
                onStockChange={handleStockChange}
                deletingId={deletingId}
                updatingStockId={updatingStockId}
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
