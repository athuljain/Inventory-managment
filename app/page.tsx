
"use client";

import { useCallback, useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import StatsCards from "@/components/StatsCards";
import ProductTable from "@/components/ProductTable";
import type { IProduct } from "@/types/product";

export default function Home() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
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

  return (
    <main className="min-h-screen bg-[#F7F6F2] md:flex">
      <Sidebar />

      <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-7xl space-y-8">
          <Header productCount={totalProducts} />

          {loading ? (
            <div className="rounded-2xl bg-white p-10 text-center text-gray-500">
              Loading inventory...
            </div>
          ) : error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
              <p className="font-semibold text-red-700">{error}</p>
              <button
                onClick={fetchProducts}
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

              <ProductTable products={products} />
            </>
          )}
        </div>
      </div>
    </main>
  );
}
