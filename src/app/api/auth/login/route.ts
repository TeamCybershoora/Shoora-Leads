import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import OtpVerification from "@/models/OTPVerification";
import { sendMail } from "@/utils/mailer";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    console.log("Received login request for email:", email); // Debug log
    if (!email || !password) {
      return NextResponse.json(
        { success: false, message: "Email & Password required" },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password || "");
    if (!isMatch) {
      return NextResponse.json(
        { success: false, message: "Invalid credentials" },
        { status: 401 }
      );
    }

    // ✅ Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    // Save OTP in OtpVerification (replace if exists for same email)
    await OtpVerification.findOneAndUpdate(
      { email },
      { otp, createdAt: new Date() },
      { upsert: true, new: true }
    );

    // ✅ Send email
    const greeting = user.name ? `Hello ${user.name},` : "Hello,";
    await sendMail(
      user.email,
      "Your OTP Code",
      `${greeting}\n\nYour OTP is ${otp}. It expires in 5 minutes.`
    );

    return NextResponse.json({
      success: true,
      message: "Login successful, OTP sent",
    });
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
