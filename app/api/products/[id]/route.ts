
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    { message: "Get product API will be implemented in Step 4" },
    { status: 501 }
  );
}

export async function PUT() {
  return NextResponse.json(
    { message: "Update product API will be implemented in Step 4" },
    { status: 501 }
  );
}

export async function DELETE() {
  return NextResponse.json(
    { message: "Delete product API will be implemented in Step 4" },
    { status: 501 }
  );
}
