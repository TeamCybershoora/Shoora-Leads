import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import cloudinary from "@/utils/cloudinary";
import User from "@/models/User";
import Lead from "@/models/Lead"; // ✅ same style as User

export async function POST(req: Request) {
  try {
    await connectDB();

    const contentType = req.headers.get("content-type") || "";

    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      const email = formData.get("email")?.toString().trim();
      const file = formData.get("file") as File | null;

      if (!email) return NextResponse.json({ error: "Email missing" }, { status: 400 });
      if (!file) return NextResponse.json({ error: "File missing" }, { status: 400 });

      const user = await User.findOne({ email });
      if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

      const buffer = Buffer.from(await file.arrayBuffer());
      const uploadRes = await new Promise<any>((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: "leads", resource_type: "raw" },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(buffer);
      });

      let leadDoc = await Lead.findOne({ userId: user._id });
     
      if (!leadDoc) leadDoc = new Lead({ userId: user._id, manualLeads: [], uploadedLeads: [] });

      leadDoc.uploadedLeads.push({
        fileName: file.name,
        fileUrl: uploadRes.secure_url,
        fileSize: file.size,
      });
       leadDoc.fileAdded = true;
      await leadDoc.save();
      return NextResponse.json({ success: true, lead: leadDoc }, { status: 201 });
    } else {
      const body = await req.json();
      const { email, manualData } = body;

      if (!email) return NextResponse.json({ error: "Email missing" }, { status: 400 });
      if (!manualData?.name || !manualData?.phone)
        return NextResponse.json({ error: "Name and phone required" }, { status: 400 });

      const user = await User.findOne({ email });
      if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

      let leadDoc = await Lead.findOne({ userId: user._id });
      if (!leadDoc) leadDoc = new Lead({ userId: user._id, manualLeads: [], uploadedLeads: [] });

      leadDoc.manualLeads.push({
        name: manualData.name,
        email: manualData.email || "",
        phone: manualData.phone,
        notes: manualData.notes || "",
      });

      await leadDoc.save();
      return NextResponse.json({ success: true, lead: leadDoc }, { status: 201 });
    }
  } catch (err: any) {
    console.error("Error in leads route:", err);
    return NextResponse.json({ error: err.message || "Internal Server Error" }, { status: 500 });
  }
}
