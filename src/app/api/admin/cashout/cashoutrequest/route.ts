import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import { Cashout } from "@/models/Cashout";
import User from "@/models/User";

export async function GET() {
  await dbConnect();

  const allCashouts = await Cashout.find().populate("userId", "email").lean();

  const formatted = allCashouts.map((c: any) => ({
    _id: c._id,
    userId: c.userId._id,
    userEmail: c.userId.email,
    qrLink: c.qrLink,
    upiId: c.upiId,
    cashouts: c.cashouts,
  }));

  return NextResponse.json({ cashouts: formatted });
}
