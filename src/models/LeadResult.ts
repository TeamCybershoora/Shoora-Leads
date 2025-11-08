import mongoose, { Schema, Document } from "mongoose";

export interface ILeadResult extends Document {
  userId: mongoose.Schema.Types.ObjectId;
  amountPaid?: number; // 👈 naya field
  success: {
    adminId: mongoose.Schema.Types.ObjectId;
    name: string;
    email: string;
    phone: string;
    price: number;
  }[];
  unsuccess: {
    adminId: mongoose.Schema.Types.ObjectId;
    name: string;
    email: string;
    phone: string;
    price: number;
  }[];
  updatedAt: Date;
}

const LeadResultSchema = new Schema<ILeadResult>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  amountPaid: { type: Number, default: 0 }, // 👈 naya field

  success: [
    {
      adminId: { type: Schema.Types.ObjectId, ref: "User", required: true },
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      price: { type: Number, required: true },
    },
  ],

  unsuccess: [
    {
      adminId: { type: Schema.Types.ObjectId, ref: "User", required: true },
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      price: { type: Number, required: true },
    },
  ],

  updatedAt: { type: Date, default: Date.now },
});

export const LeadResult =
  mongoose.models.LeadResult ||
  mongoose.model<ILeadResult>("LeadResult", LeadResultSchema);
