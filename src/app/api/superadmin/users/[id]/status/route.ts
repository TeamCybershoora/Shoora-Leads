import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function PUT(req: Request, context: { params: Promise<{ id: string }> }) {
  try {
    // 🔹 Yeh naya Next.js rule hai — params ko await karo
    const { id } = await context.params;

    await connectDB();

    const { status } = await req.json();

    await User.findByIdAndUpdate(id, { status });

    return NextResponse.json({ success: true, message: "User status updated" });
  } catch (error: any) {
    console.error("Error updating status:", error);
    return NextResponse.json(
      { success: false, message: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
