import { NextResponse } from "next/server";
import cloudinary from "@/utils/cloudinary";
import User from "@/models/User";
import { Cashout } from "@/models/Cashout";
import connectDB from "@/lib/db";

export async function POST(req: Request) {
  await connectDB();

  try {
    // Email from query param
    const url = new URL(req.url);
    const email = url.searchParams.get("email")?.trim();
    if (!email) return NextResponse.json({ error: "Email missing" }, { status: 400 });

    // File from formData
    const formData = await req.formData();
    const file = formData.get("qr") as File | null;
    if (!file) return NextResponse.json({ error: "No file uploaded" }, { status: 400 });

    const user = await User.findOne({ email });
    if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Upload to Cloudinary
    const uploadRes: any = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        { folder: "cashout_qr", public_id: `${email}_qr`, overwrite: true },
        (err, result) => (err ? reject(err) : resolve(result))
      );
      stream.end(buffer);
    });

    // Save QR URL in Cashout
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

  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
