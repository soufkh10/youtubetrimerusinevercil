import { NextResponse } from "next/server";

export async function PUT() {
  return new NextResponse(null, { status: 200 });
}

export async function GET() {
  return NextResponse.json(
    {
      error: "Mock storage does not retain files. Configure object storage to download completed clips.",
    },
    { status: 404 },
  );
}
