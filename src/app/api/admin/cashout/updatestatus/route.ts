import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import cloudinary from "@/utils/cloudinary";
import { Cashout } from "@/models/Cashout";
import User from "@/models/User";
import { LeadResult } from "@/models/LeadResult";
import { Readable } from "stream";

export async function POST(req: NextRequest) {
  await dbConnect();

  try {
    const { searchParams } = new URL(req.url);
    const cashoutDocId = searchParams.get("userId"); // 🔹 actually Cashout _id
    const cashoutId = searchParams.get("cashoutId");

    if (!cashoutDocId || !cashoutId) {
      return NextResponse.json(
        { success: false, message: "Missing cashoutDocId or cashoutId" },
        { status: 400 }
      );
    }

    const formData = await req.formData();
    const status = formData.get("status") as "approved" | "rejected";
    const adminEmail = formData.get("adminEmail") as string;
    const file = formData.get("ss") as File | null;

    if (!adminEmail)
      return NextResponse.json(
        { success: false, message: "Admin email missing" },
        { status: 400 }
      );

    const admin = await User.findOne({ email: adminEmail });
    if (!admin)
      return NextResponse.json(
        { success: false, message: "Admin not found" },
        { status: 404 }
      );

    const cashoutDoc = await Cashout.findById(cashoutDocId);
    if (!cashoutDoc)
      return NextResponse.json(
        { success: false, message: "Cashout document not found" },
        { status: 404 }
      );

    const cashoutItem = cashoutDoc.cashouts.id(cashoutId);
    if (!cashoutItem)
      return NextResponse.json(
        { success: false, message: "Cashout item not found" },
        { status: 404 }
      );

    // 🔹 Update status & admin
    cashoutItem.status = status;
    cashoutItem.adminId = admin._id;

    // 🔹 If approved, upload screenshot to Cloudinary
    if (status === "approved" && file) {
      const buffer = Buffer.from(await file.arrayBuffer());

      const uploadedUrl = await new Promise<string>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "cashout_proofs" },
          (err, result) => {
            if (err || !result) return reject(err);
            resolve(result.secure_url);
          }
        );
        Readable.from(buffer).pipe(stream);
      });

      cashoutItem.ssLink = uploadedUrl;

      // 🔹 Update LeadResult amountPaid
      const leadResult = await LeadResult.findOne({ userId: cashoutDoc.userId });
      if (leadResult) {
        leadResult.amountPaid = (leadResult.amountPaid || 0) + cashoutItem.amount;
        await leadResult.save();
      }
    }

    await cashoutDoc.save();

    return NextResponse.json({
      success: true,
      message: `Cashout ${status} successfully`,
    });
  } catch (err: any) {
    console.error("Cashout update error:", err);
    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
        error: err.message,
      },
      { status: 500 }
    );
  }
}
