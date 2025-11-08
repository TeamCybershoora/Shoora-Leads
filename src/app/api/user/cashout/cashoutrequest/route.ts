import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import User from "@/models/User";
import { Cashout } from "@/models/Cashout";

export async function POST(req: Request) {
  try {
    await dbConnect();

    const data = await req.json();
    const { email, amount, method } = data;

    if (!email || !amount) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Find the user
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    // Find or create user's cashout document
    let cashoutDoc = await Cashout.findOne({ userId: user._id });

    if (!cashoutDoc) {
      cashoutDoc = new Cashout({
        userId: user._id,
        qrLink: "",
        upiId: "",
        stripeId: "",
        cashouts: [],
      });
    }

    // New cashout request object
    const newRequest = {
      amount,
      date: new Date(),
      status: "pending",
      adminId: null,
      ssLink: "",
      method: method || "qr", // optional method field
    };

    cashoutDoc.cashouts.push(newRequest);
    cashoutDoc.updatedAt = new Date();

    await cashoutDoc.save();

    return NextResponse.json(
      { success: true, message: "Cashout request submitted successfully" },
      { status: 201 }
    );
  } catch (err: any) {
    console.error("CashoutRequest Error:", err);
    return NextResponse.json(
      { success: false, message: "Failed to submit cashout request", error: err.message },
      { status: 500 }
    );
  }
}
