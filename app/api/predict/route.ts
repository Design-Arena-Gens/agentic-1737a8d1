import { NextRequest, NextResponse } from "next/server";
import { predictStemi, type StemiInput } from "@/lib/stemiModel";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as StemiInput;

    // Basic validation
    if (!body || typeof body.age !== "number" || !("stElev" in body)) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const result = predictStemi(body);
    return NextResponse.json(result, { status: 200 });
  } catch (err) {
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
