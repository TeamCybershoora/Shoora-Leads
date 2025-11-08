import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  await connectDB();
  const { role } = await req.json();
  await User.findByIdAndUpdate(params.id, { role });
  return NextResponse.json({ success: true });
}
