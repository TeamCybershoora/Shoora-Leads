import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import OtpVerification from "@/models/OTPVerification";

export async function POST(req: NextRequest) {
  try {
    const { email, otp } = await req.json();

    if (!email || !otp) {
      return NextResponse.json(
        { success: false, message: "Email and OTP are required" },
        { status: 400 }
      );
    }

    await connectDB();

    // OTP find
    const record = await OtpVerification.findOne({ email });

    if (!record) {
      return NextResponse.json(
        { success: false, message: "OTP not found or expired" },
        { status: 400 }
      );
    }

    // Check OTP match
    if (record.otp !== otp) {
      return NextResponse.json(
        { success: false, message: "Invalid OTP" },
        { status: 400 }
      );
    }

    // OTP sahi hai → delete entry (single use)
    await OtpVerification.deleteOne({ email });

    return NextResponse.json(
      { success: true, message: "OTP verified successfully"},
      { status: 200 }
    );
  } catch (err: any) {
    console.error("Verify OTP error:", err);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
