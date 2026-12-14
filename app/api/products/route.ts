
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(
    { message: "Product GET API will be implemented in Step 4" },
    { status: 501 }
  );
}

export async function POST() {
  return NextResponse.json(
    { message: "Product POST API will be implemented in Step 4" },
    { status: 501 }
  );
}
