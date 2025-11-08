import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Lead from "@/models/Lead";
import User from "@/models/User";

export async function GET(req: Request, context: { params: { id: string } }) {
  await connectDB();

  try {
    const url = new URL(req.url);
    const adminEmail = url.searchParams.get("adminEmail");
    const userId = context.params.id;

    if (!userId) {
      return NextResponse.json({ success: false, message: "User ID required" }, { status: 400 });
    }

    const lead = await Lead.findOne({ userId }).populate("userId").lean() as { adminGranted?: string | null, manualLeads?: any[], uploadedLeads?: any[] };

    if (!lead) {
      return NextResponse.json({ success: false, message: "Lead not found" }, { status: 404 });
    }

    // ✅ admin email se admin find karke update karo
    if (adminEmail) {
      const adminUser = await User.findOne({ email: adminEmail }) as { _id: string } | null;
      if (adminUser && (!lead.adminGranted || lead.adminGranted.toString() !== adminUser._id.toString())) {
        await Lead.updateOne({ userId }, { adminGranted: adminUser._id });
      }
    }

    return NextResponse.json({
      success: true,
      manualLeads: lead.manualLeads || [],
      uploadedLeads: lead.uploadedLeads || [],
      adminGranted: lead.adminGranted || null,
    });
  } catch (err) {
    console.error("❌ Error fetching lead:", err);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}

