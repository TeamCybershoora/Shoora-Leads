// app/api/superadmin/users/route.ts
import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";

export async function GET(req: Request) {
  try {
    // 1️⃣ Connect to MongoDB
    await connectDB();

    // 2️⃣ Extract query parameter (e.g., ?role=user)
    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role"); // e.g., user / admin / superadmin

    // 3️⃣ Build filter condition
    const filter: any = {};
    if (role) filter.role = role; // only filter if provided

    // 4️⃣ Fetch users (excluding sensitive fields)
    const users = await User.find(filter, {
      password: 0,
      googleId: 0,
      failedLoginAttempts: 0,
      lockUntil: 0,
    }).sort({ createdAt: -1 });

    // 5️⃣ Return result
    return NextResponse.json(users, { status: 200 });
  } catch (err: any) {
    console.error("Error fetching users:", err);
    return NextResponse.json(
      { error: err.message || "Something went wrong" },
      { status: 500 }
    );
  }
}
