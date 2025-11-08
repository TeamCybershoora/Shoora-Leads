import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Contact from "@/models/Contact";
import User from "@/models/User";

export async function GET(req: NextRequest) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required." },
        { status: 400 }
      );
    }

    // 🔹 1. Find the user by email
    const user = await User.findOne({ email }).select("_id name email");
    if (!user) {
      // no user → no messages
      return NextResponse.json({ success: true, messages: [] }, { status: 200 });
    }

    // 🔹 2. Find all contact messages for that user ID
    const contacts = await Contact.find({ userId: user._id })
      .sort({ createdAt: 1 }) // oldest first → chat-like order
      .select("message adminReply createdAt repliedAt")
      .lean();

    // 🔹 3. Format clean response array
    const formattedMessages = contacts.map((item) => ({
      message: item.message || "",
      adminReply: item.adminReply || null,
      createdAt: item.createdAt,
      repliedAt: item.repliedAt || null,
    }));

    // ✅ Final structured response
    return NextResponse.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
      messages: formattedMessages,
    });
  } catch (err: any) {
    console.error("❌ Error fetching user messages:", err);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
