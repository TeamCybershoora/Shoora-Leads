import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import  User from "@/models/User";
import { LeadResult } from "@/models/LeadResult";

export async function POST(req: Request) {
  try {
    await connectDB();

    const { email } = await req.json();

    if (!email)
      return NextResponse.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );

    // Step 1️⃣ - Find user by email
    const user = await User.findOne({ email }).select("_id");
    if (!user)
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );

    // Step 2️⃣ - Find leads by userId
    const leadResult = await LeadResult.findOne({ userId: user._id });

    if (!leadResult)
      return NextResponse.json({
        success: true,
        message: "No leads found for this user",
        successLeads: [],
      });

    // Step 3️⃣ - Return only success leads
    return NextResponse.json({
      success: true,
      userId: user._id,
      successLeads: leadResult.success || [],
    });
  } catch (err) {
    console.error("Error fetching overview:", err);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
