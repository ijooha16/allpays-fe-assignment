import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: { mchtCode: string }}) {
  const { mchtCode } = await params;

  if (!mchtCode) {
    return NextResponse.json({ status: "error", message: "mchtCode is required" }, { status: 400 });
  }

  try {
    const upstreamRes = await fetch(`https://recruit.paysbypays.com/api/v1/merchants/details/${encodeURIComponent(mchtCode)}`, {
      method: "GET",
    });

    const data = await upstreamRes.json().catch(() => null);

    if (!upstreamRes.ok) {
      return NextResponse.json(
        { status: "error", message: data?.message ?? "Upstream error", upstreamStatus: upstreamRes.status },
        { status: upstreamRes.status }
      );
    }

    return NextResponse.json(data);
  } catch (err) {
    console.error("/api/merchants/details/[mchtCode] error:", err);
    return NextResponse.json({ status: "error", message: "Internal Server Error" }, { status: 500 });
  }
}