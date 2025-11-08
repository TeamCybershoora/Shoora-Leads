// app/api/user/leads/checkleads/liveleads/route.ts
import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { LeadResult } from "@/models/LeadResult";

export async function GET(req: NextRequest) {
  try {
    await dbConnect();

    const url = new URL(req.url);
    const email = url.searchParams.get("email");
    if (!email) return NextResponse.json({ message: "Email required" }, { status: 400 });

    const user = await User.findOne({ email });
    if (!user) return NextResponse.json({ message: "User not found" }, { status: 404 });

    const leadResult = await LeadResult.findOne({ userId: user._id }).lean();
    if (!leadResult) return NextResponse.json({ message: "No leads found" }, { status: 404 });

    // Reverse so latest leads appear first
    const latestLeadResult = {
      success: leadResult.success ? [...leadResult.success].reverse() : [],
      unsuccess: leadResult.unsuccess ? [...leadResult.unsuccess].reverse() : [],
    };

    return NextResponse.json({ latestLeadResult, amountPaid: leadResult?.amountPaid || 0 });
  } catch (err) {
    console.error("Live leads error:", err);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
