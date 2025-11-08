import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Cashout } from "@/models/Cashout";
import User from "@/models/User";

export async function GET() {
  await dbConnect();

  try {
    // 1️⃣ Find all cashouts and populate userId and adminId
    const allCashouts = await Cashout.find()
      .populate("userId", "email")
      .populate("cashouts.adminId", "email") // nested populate
      .lean();

    // 2️⃣ Format response for frontend
    const formatted = allCashouts.map((c: any) => ({
      _id: c._id,
      userId: c.userId._id,
      userEmail: c.userId.email,
      qrLink: c.qrLink,
      upiId: c.upiId,
      cashouts: c.cashouts.map((req: any) => ({
        _id: req._id,
        amount: req.amount,
        date: req.date,
        status: req.status,
        ssLink: req.ssLink,
        method: req.method,
        adminId: req.adminId?._id || null,
        adminName: req.adminId?.email || "-", // 👈 admin email dikhega
      })),
    }));

    return NextResponse.json({ cashouts: formatted });
  } catch (err) {
    console.error("Superadmin cashouts fetch error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to fetch cashouts", error: (err as any).message },
      { status: 500 }
    );
  }
}
