import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch("https://recruit.paysbypays.com/api/v1/common/payment-status/all", {
      method: "GET",
    });

    if (!res.ok) {
      return NextResponse.json(
        { status: "error", message: "External API Error", upstreamStatus: res.status },
        { status: res.status }
      );
    }

    const data = await res.json();

    return NextResponse.json(data);
  } catch (error: unknown) {
    console.error("/api/payments/list GET error:", error);
    return NextResponse.json(
      { status: "error", message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
