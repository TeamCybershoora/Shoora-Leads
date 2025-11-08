import mongoose, { Schema, Document } from "mongoose";

export interface IContact extends Document {
  userId?: mongoose.Schema.Types.ObjectId; // user who submitted
  name: string;
  email: string;
  message: string;
  createdAt: Date;
  adminId?: mongoose.Schema.Types.ObjectId; // admin who replied
  adminReply?: string; // reply message
  repliedAt?: Date; // reply timestamp
}

const ContactSchema = new Schema<IContact>({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // 👈 new field
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },

  // Admin response fields
  adminId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  adminReply: { type: String },
  repliedAt: { type: Date },
});

export default mongoose.models.Contact ||
  mongoose.model<IContact>("Contact", ContactSchema);
