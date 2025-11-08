import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    await connectDB();
    const { email, name, phone, bio, password } = await req.json();

    if (!email) return NextResponse.json({ error: "Email missing" }, { status: 400 });

    const user = await User.findOne({ email });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    // Update fields
    user.name = name ?? user.name;
    user.phone = phone ?? user.phone;
    user.bio = bio ?? user.bio;
    user.address = user.address ?? ""; // Ensure address is not undefined

    // Update password if provided
    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      user.password = hashed;
    }

    await user.save();

    const { password: _, ...rest } = user.toObject();
    return NextResponse.json({ success: true, user: rest }, { status: 200 });
  } catch (err: any) {
    console.error(err);
    return NextResponse.json({ error: err.message || "Internal Server Error" }, { status: 500 });
  }
}
