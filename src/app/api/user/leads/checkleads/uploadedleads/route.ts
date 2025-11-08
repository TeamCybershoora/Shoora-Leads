import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Lead from "@/models/Lead";
import User from "@/models/User";

export async function GET(req: Request) {
  try {
    await connectDB();

    const url = new URL(req.url);
    const email = url.searchParams.get("email");

    if (!email) return NextResponse.json({ success: false, message: "Email missing" }, { status: 400 });

    const user = await User.findOne({ email });
    if (!user) return NextResponse.json({ success: false, message: "User not found" }, { status: 404 });

    const leadDoc = await Lead.findOne({ userId: user._id });

    return NextResponse.json({
      success: true,
      manualLeads: leadDoc?.manualLeads || [],
      uploadedLeads: leadDoc?.uploadedLeads || [],
    });
  } catch (err: any) {
    console.error("Error fetching leads:", err);
    return NextResponse.json({ success: false, message: err.message || "Internal server error" }, { status: 500 });
  }
}
