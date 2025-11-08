import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import Lead from "@/models/Lead";
import { LeadResult } from "@/models/LeadResult";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, email, mobile, status, price, adminEmail } = body;

    if (!adminEmail) {
      return NextResponse.json(
        { message: "Admin email is required" },
        { status: 400 }
      );
    }

    // 1️⃣ Find admin user
    const admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      return NextResponse.json({ message: "Admin not found" }, { status: 404 });
    }

    // 2️⃣ Find lead where this admin is assigned
    const leadDoc = await Lead.findOne({ adminGranted: admin._id });
    if (!leadDoc) {
      return NextResponse.json(
        { message: "No leads found for this admin" },
        { status: 404 }
      );
    }

    // 3️⃣ Get the userId (owner of the lead)
    const userId = leadDoc.userId;

    // 4️⃣ Determine price based on status
    const finalPrice = status === "Success" ? Number(price) || 0 : 0;

    // 5️⃣ Prepare feedback entry
    const feedbackEntry = {
      adminId: admin._id,
      name,
      email,
      phone: mobile,
      price: finalPrice,
    };

    // 6️⃣ Find or create LeadResult for this user
    let leadResult = await LeadResult.findOne({ userId });

    if (!leadResult) {
      leadResult = new LeadResult({
        userId,
        success: [],
        unsuccess: [],
      });
    }

    // 7️⃣ Push feedback in correct array
    if (status === "Success") {
      leadResult.success.push(feedbackEntry);
    } else {
      leadResult.unsuccess.push(feedbackEntry);
    }

    leadResult.updatedAt = new Date();
    await leadResult.save();

    return NextResponse.json(
      { message: "Feedback submitted successfully", leadResult },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Feedback submission error:", error);
    return NextResponse.json(
      { message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}
