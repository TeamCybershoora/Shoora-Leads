import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import { sendMail } from "@/utils/mailer";
import OtpVerification from "@/models/OTPVerification"; // 👈 OTP model

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email } = body;

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );
    }

    await connectDB();

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiry

    // Save OTP in OtpVerification collection (overwrite if already exists for same email)
    await OtpVerification.findOneAndUpdate(
      { email },
      { otp, otpExpiry },
      { upsert: true, new: true }
    );

    console.log("OTP generated:", otp);

    // Message depending on name availability
    const greeting = name ? `Hello ${name},` : "Hello,";

    // Send OTP via email
    await sendMail(
      email,
      "Your OTP Code",
      `${greeting}\n\nYour OTP is ${otp}. It expires in 10 minutes.`
    );

    return NextResponse.json(
      { success: true, message: "OTP sent successfully" },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Send OTP error:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

