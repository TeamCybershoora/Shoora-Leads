import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Contact from "@/models/Contact";
import User from "@/models/User"; // 👈 import user model

export async function POST(req: NextRequest) {
  await dbConnect();

  try {
    const { name, email, message, userEmail } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "All fields are required." },
        { status: 400 }
      );
    }
    // ✅ Find user by email
    let user = null;
    if (userEmail) {
      user = await User.findOne({ email: userEmail }).select("_id");
    }

    // ✅ Create contact with userId if found
    const newContact = new Contact({
      name,
      email,
      message,
      userId: user ? user._id : null, // 👈 set user id here
    });

    await newContact.save();

    return NextResponse.json({
      success: true,
      message: "Query submitted successfully!",
      contact: newContact,
    });
  } catch (err: any) {
    console.error("Error saving contact:", err);
    return NextResponse.json(
      { success: false, message: "Internal server error." },
      { status: 500 }
    );
  }
}
