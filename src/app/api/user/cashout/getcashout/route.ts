import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import User from "@/models/User";
import { Cashout } from "@/models/Cashout";

export async function GET(req: Request) {
  await connectDB();

  try {
    // Parse email from query params
    const { searchParams } = new URL(req.url);
    const email = searchParams.get("email");

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Find user's cashout document
    const cashoutDoc = await Cashout.findOne({ userId: user._id });

    if (!cashoutDoc) {
      return NextResponse.json({ requests: [], qrLink: "", upiId: "" }, { status: 200 });
    }

    // Sort cashouts (latest first)
    const sortedCashouts = (cashoutDoc.cashouts || [])
      .slice()
      .sort((a: { date: string | number | Date; }, b: { date: string | number | Date; }) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return NextResponse.json(
      {
        requests: sortedCashouts.map((item: { amount: any; date: any; method: any; status: any; ssLink: any; }) => ({
          amount: item.amount,
          date: item.date,
          method: item.method,
          status: item.status,
          ssLink: item.ssLink || "",
        })),
        qrLink: cashoutDoc.qrLink || "",
        upiId: cashoutDoc.upiId || "",
        
      },
      { status: 200 }
    );
  } catch (err) {
    console.error("GetCashout Error:", err);
    return NextResponse.json({ error: "Failed to fetch cashout data" }, { status: 500 });
  }
}
