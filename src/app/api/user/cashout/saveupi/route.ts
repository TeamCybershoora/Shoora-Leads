// src/app/api/user/cashout/saveupi/route.ts
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { Cashout } from "@/models/Cashout";

export async function POST(req: Request) {
  await connectDB();

  try {
    const data = await req.json();
    const { email, upiId } = data;

    if (!email || !upiId) {
      return NextResponse.json({ error: "Email and UPI ID are required" }, { status: 400 });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Find or create Cashout document
    let cashoutDoc = await Cashout.findOne({ userId: user._id });
    if (!cashoutDoc) {
      cashoutDoc = new Cashout({
        userId: user._id,
        qrLink: "",
        upiId: upiId.trim(),
        stripeId: "",
        cashouts: [],
      });
    } else {
      cashoutDoc.upiId = upiId.trim(); // update existing
    }

    await cashoutDoc.save();

    return NextResponse.json({ success: true, message: "UPI ID saved successfully" }, { status: 200 });
  } catch (err) {
    console.error("SaveUPI Error:", err);
    return NextResponse.json({ error: "Failed to save UPI ID" }, { status: 500 });
  }
}
