import { NextResponse } from "next/server";
import Lead from "@/models/Lead";
import connectDB from "@/lib/db";
import cloudinary from "@/utils/cloudinary";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    await connectDB();

    const contentType = req.headers.get("content-type") || "";

    // ------------------- Upload Leads -------------------
    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const email = formData.get("email") as string;
      const file = formData.get("file") as File | null;

      if (!email || !file) {
        return NextResponse.json({ error: "Email or file missing" }, { status: 400 });
      }

      const user = await User.findOne({ email });
      if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      // File buffer
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // Cloudinary Upload
      const uploadRes = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "leads" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(buffer);
      });

      const newLead = new Lead({
        userId: user._id,
        type: "upload",
        fileData: {
          fileName: file.name,
          fileUrl: uploadRes.secure_url,
          fileSize: file.size,
        },
      });

      await newLead.save();
      return NextResponse.json({ success: true, lead: newLead }, { status: 201 });
    }

    // ------------------- Add Lead (Manual) -------------------
    else {
      const body = await req.json();
      const { email, manualData } = body;

      if (!email || !manualData?.name || !manualData?.phone) {
        return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
      }

      const user = await User.findOne({ email });
      if (!user) {
        return NextResponse.json({ error: "User not found" }, { status: 404 });
      }

      const newLead = new Lead({
        userId: user._id,
        type: "manual",
        manualData: {
          name: manualData.name,
          email: manualData.email || "",
          phone: manualData.phone,
          notes: manualData.notes || "",
        },
      });

      await newLead.save();
      return NextResponse.json({ success: true, lead: newLead }, { status: 201 });
    }
  } catch (err: any) {
    console.error("Error in leads route:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
