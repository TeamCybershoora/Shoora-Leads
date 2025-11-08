import mongoose, { Schema, Document } from "mongoose";

export interface ILead extends Document {
  userId: mongoose.Schema.Types.ObjectId; // user jisne leads banayi
  adminGranted?: mongoose.Schema.Types.ObjectId | null; // 👈 admin jiske through grant hua
  fileAdded: boolean;
  manualLeads: {
    name: string;
    email?: string;
    phone: string;
    notes?: string;
    status: "pending" | "complete";
  }[];
  uploadedLeads: {
    fileName: string;
    fileUrl: string;
    fileSize: number;
    status: "pending" | "complete";
  }[];
}

const LeadSchema = new Schema<ILead>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },

  // 👇 Admin granted field — stores admin’s ObjectId if granted
  adminGranted: { type: Schema.Types.ObjectId, ref: "User", default: null },

  // 👇 File tracking
  fileAdded: { type: Boolean, default: false },

  // 👇 Manual leads array
  manualLeads: [
    {
      name: { type: String, required: true },
      email: { type: String },
      phone: { type: String, required: true },
      notes: { type: String },
      status: { type: String, enum: ["pending", "complete"], default: "pending" },
    },
  ],

  // 👇 Uploaded leads array
  uploadedLeads: [
    {
      fileName: { type: String, required: true },
      fileUrl: { type: String, required: true },
      fileSize: { type: Number, required: true },
      status: { type: String, enum: ["pending", "complete"], default: "pending" },
    },
  ],
});

const Lead = mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);
export default Lead;
