
"use client";

import { useState, type FormEvent } from "react";
import { productSchema } from "@/schemas/productSchema";
import type { IProduct } from "@/types/product";

interface ProductFormProps {
  onSuccess: () => void;
  onCancel: () => void;
  initialProduct?: IProduct | null;
}

export default function ProductForm({
  onSuccess,
  onCancel,
  initialProduct = null,
}: ProductFormProps) {
  const isEditing = Boolean(initialProduct);

  const [name, setName] = useState(initialProduct?.name ?? "");
  const [sku, setSku] = useState(initialProduct?.sku ?? "");
  const [price, setPrice] = useState(
    initialProduct ? String(initialProduct.price) : ""
  );
  const [stock, setStock] = useState(
    initialProduct ? String(initialProduct.stock) : ""
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setErrors({});
    setApiError("");

    const productData = {
      name,
      sku,
      price: price.trim() === "" ? NaN : Number(price),
      stock: stock.trim() === "" ? NaN : Number(stock),
    };

    const validation = productSchema.safeParse(productData);

    if (!validation.success) {
      const fieldErrors: Record<string, string> = {};

      validation.error.issues.forEach((issue) => {
        const field = String(issue.path[0]);

        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      });

      setErrors(fieldErrors);
      return;
    }

    try {
      setSubmitting(true);

      const url = isEditing
        ? `/api/products/${initialProduct?._id}`
        : "/api/products";

      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(validation.data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Failed to save product");
      }

      onSuccess();
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-[#252927] outline-none transition placeholder:text-gray-400 focus:border-[#23483F] focus:ring-2 focus:ring-[#23483F]/10";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
      <div className="my-auto w-full max-w-xl rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-xl font-bold text-[#252927]">
              {isEditing ? "Edit Product" : "Add New Product"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {isEditing
                ? "Update the product details below."
                : "Enter the product details below."}
            </p>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg px-3 py-1 text-xl text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
            aria-label="Close form"
          >
            ×
          </button>
        </div>

        {apiError && (
          <div className="mt-5 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label className="text-sm font-semibold text-gray-700">
              Product Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="e.g. Wireless Mouse"
              maxLength={100}
              className={inputClass}
            />

            {errors.name && (
              <p className="mt-1 text-xs text-red-600">{errors.name}</p>
            )}
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700">
              SKU
            </label>

            <input
              type="text"
              value={sku}
              onChange={(event) => setSku(event.target.value)}
              placeholder="e.g. WM-001"
              maxLength={50}
              className={inputClass}
            />

            {errors.sku && (
              <p className="mt-1 text-xs text-red-600">{errors.sku}</p>
            )}

            <p className="mt-1 text-xs text-gray-400">
              SKU must be unique for every product.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="text-sm font-semibold text-gray-700">
                Price (₹)
              </label>

              <input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(event) => setPrice(event.target.value)}
                placeholder="599"
                className={inputClass}
              />

              {errors.price && (
                <p className="mt-1 text-xs text-red-600">{errors.price}</p>
              )}
            </div>

            <div>
              <label className="text-sm font-semibold text-gray-700">
                Stock Quantity
              </label>

              <input
                type="number"
                min="0"
                step="1"
                value={stock}
                onChange={(event) => setStock(event.target.value)}
                placeholder="10"
                className={inputClass}
              />

              {errors.stock && (
                <p className="mt-1 text-xs text-red-600">{errors.stock}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onCancel}
              disabled={submitting}
              className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-[#23483F] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#19372F] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting
                ? "Saving..."
                : isEditing
                  ? "Update Product"
                  : "Save Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
