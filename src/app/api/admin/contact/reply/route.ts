import { NextResponse } from "next/server";
import mongoose from "mongoose";
import Contact from "@/models/Contact"; // your contact model
import User from "@/models/User"; // your admin/user model
import connectDB from "@/lib/db"; // your DB connection helper

// POST => /api/admin/contact/reply/:id
export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    await connectDB();
    const { reply, contactId, adminEmail } = await req.json();
    if (!reply || !adminEmail) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // Find admin by email
    const admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      return NextResponse.json({ error: "Admin not found" }, { status: 404 });
    }

    // Update contact record
    const updatedContact = await Contact.findByIdAndUpdate(
      contactId,
      {
        adminId: admin._id,
        adminReply: reply,
        repliedAt: new Date(),
      },
      { new: true }
    );

    if (!updatedContact) {
      return NextResponse.json({ error: "Contact not found" }, { status: 404 });
    }

    return NextResponse.json({
      message: "Reply saved successfully",
      contact: updatedContact,
    });
  } catch (error) {
    console.error("Error replying to contact:", error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
