import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Lead from "@/models/Lead"; // adjust import path if needed

export async function PATCH(req: NextRequest) {
  try {
    await connectDB();

    const { userId, fileName, status } = await req.json();

    if (!userId || !fileName || !status) {
      return NextResponse.json(
        { message: "Missing required fields." },
        { status: 400 }
      );
    }

    // 🔍 Update the uploaded lead's status in uploadedLeads array
    const leadDoc = await Lead.findOneAndUpdate(
      {
        userId,
        "uploadedLeads.fileName": fileName,
      },
      {
        $set: {
          "uploadedLeads.$.status": status,
        },
      },
      { new: true }
    );

    if (!leadDoc) {
      return NextResponse.json(
        { message: "Lead or file not found." },
        { status: 404 }
      );
    }

    // ✅ Check if all uploadedLeads are complete → then mark fileAdded false
    const allComplete =
      leadDoc.uploadedLeads.every((f: any) => f.status === "complete") &&
      leadDoc.manualLeads.every((f: any) => f.status === "complete");

    if (allComplete && leadDoc.fileAdded) {
      leadDoc.fileAdded = false;
      await leadDoc.save();
    }

    return NextResponse.json(
      {
        message: "File status updated successfully.",
        updatedLead: leadDoc,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error updating file status:", error);
    return NextResponse.json(
      { message: "Internal Server Error", error: error.message },
      { status: 500 }
    );
  }
}
