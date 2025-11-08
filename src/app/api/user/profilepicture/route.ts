import { NextResponse } from "next/server";
import cloudinary from "@/utils/cloudinary";
import User from "@/models/User";
import { Cashout } from "@/models/Cashout";
import connectDB from "@/lib/db";

export const config = { api: { bodyParser: false } };

export async function POST(req: Request) {
  try {
    await connectDB();

    const contentType = req.headers.get("content-type") || "";
    if (!contentType.includes("multipart/form-data")) {
      return NextResponse.json({ error: "Content-Type must be multipart/form-data" }, { status: 400 });
    }

    // Parse FormData
    const formData = await req.formData();
    const email = formData.get("email")?.toString().trim();
    const file = formData.get("qr") as File | null;

    if (!email) return NextResponse.json({ error: "Email missing" }, { status: 400 });
    if (!file) return NextResponse.json({ error: "No QR file uploaded" }, { status: 400 });

    const user = await User.findOne({ email });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Upload to Cloudinary
    let uploadRes;
    try {
      uploadRes = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "cashout_qr", public_id: `${email}_qr`, overwrite: true },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(buffer);
      });
    } catch (err) {
      console.error("Cloudinary upload failed:", err);
      return NextResponse.json({ error: "Cloudinary upload failed" }, { status: 500 });
    }

    // Find existing Cashout doc or create new
    let cashoutDoc = await Cashout.findOne({ userId: user._id });
    if (!cashoutDoc) {
      cashoutDoc = new Cashout({
        userId: user._id,
        qrLink: uploadRes.secure_url,
        cashouts: [],
        upiId: "",
        stripeId: "",
      });
    } else {
      cashoutDoc.qrLink = uploadRes.secure_url;
    }

    await cashoutDoc.save();

    return NextResponse.json({ success: true, url: uploadRes.secure_url, message: "QR uploaded successfully" }, { status: 201 });
  } catch (err: any) {
    console.error("Error in QR upload route:", err);
    return NextResponse.json({ error: err.message || "Internal Server Error" }, { status: 500 });
  }
}
