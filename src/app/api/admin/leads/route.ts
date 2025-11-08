import { NextResponse } from "next/server";
import Lead from "@/models/Lead"; // 👈 apna model path yahan sahi lagana
import  connectDB  from "@/lib/db"; // 👈 connection utility (niche bataya gaya hai)

// ✅ GET — Fetch all leads where fileAdded:true OR adminGranted != null
export async function GET() {
  try {
    // 1️⃣ Connect to MongoDB
    await connectDB();

    // 2️⃣ Fetch leads
    const leads = await Lead.find({
      $or: [{ fileAdded: true }, { adminGranted: { $ne: null } }],
    })
      .populate("userId", "name email") // user details
      .populate("adminGranted", "name email") // admin details
      .sort({ createdAt: -1 });

    // 3️⃣ Return response
    return NextResponse.json(leads);
  } catch (err: any) {
    console.error("❌ Error fetching leads:", err);
    return NextResponse.json(
      { error: "Error fetching leads", details: err.message },
      { status: 500 }
    );
  }
}
