import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Contact from "@/models/Contact";

export async function GET() {
  try {
    // Connect to MongoDB
    await connectDB();

    // Fetch all contacts, latest first
    const contacts = await Contact.find().sort({ createdAt: -1 });

    return NextResponse.json(contacts, { status: 200 });
  } catch (err: any) {
    console.error("Error fetching contacts:", err);
    return NextResponse.json(
      { error: err.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
