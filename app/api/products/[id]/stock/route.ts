
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "@/lib/mongodb";
import Product from "@/models/Product";

interface StockRequest {
  direction: "increase" | "decrease";
  quantity: number;
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json(
        { success: false, message: "Invalid product ID" },
        { status: 400 }
      );
    }

    const body: unknown = await request.json();

    if (
      typeof body !== "object" ||
      body === null ||
      !("direction" in body) ||
      !("quantity" in body)
    ) {
      return NextResponse.json(
        { success: false, message: "Direction and quantity are required" },
        { status: 400 }
      );
    }

    const { direction, quantity } = body as StockRequest;

    if (direction !== "increase" && direction !== "decrease") {
      return NextResponse.json(
        { success: false, message: "Invalid stock direction" },
        { status: 400 }
      );
    }

    if (
      typeof quantity !== "number" ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return NextResponse.json(
        { success: false, message: "Quantity must be a positive whole number" },
        { status: 400 }
      );
    }

    await connectDB();

    // Atomic update: the stock condition and decrement happen together.
    const filter =
      direction === "decrease"
        ? { _id: id, stock: { $gte: quantity } }
        : { _id: id };

    const amount = direction === "increase" ? quantity : -quantity;

    const product = await Product.findOneAndUpdate(
      filter,
      { $inc: { stock: amount } },
      { new: true, runValidators: true }
    );

    if (!product) {
      const existingProduct = await Product.findById(id);

      if (!existingProduct) {
        return NextResponse.json(
          { success: false, message: "Product not found" },
          { status: 404 }
        );
      }

      return NextResponse.json(
        {
          success: false,
          message: "Insufficient stock. Stock cannot be negative.",
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Stock updated successfully",
        product,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Stock update error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to update stock" },
      { status: 500 }
    );
  }
}
