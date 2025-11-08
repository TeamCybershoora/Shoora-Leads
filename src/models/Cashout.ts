import mongoose, { Schema, Document } from "mongoose";

export interface ICashoutRequest {
  adminId?: mongoose.Schema.Types.ObjectId;
  amount: number;
  date: Date;
  status: "pending" | "approved" | "rejected";
  ssLink?: string;
  method?: "upi" | "qr" | "stripe";
}

export interface ICashout extends Document {
  userId: mongoose.Schema.Types.ObjectId;
  qrLink?: string;
  upiId?: string;
  stripeId?: string;
  cashouts: ICashoutRequest[];
  updatedAt: Date;
}

const CashoutRequestSchema = new Schema<ICashoutRequest>({
  adminId: { type: Schema.Types.ObjectId, ref: "User", default: null, required: false},
  amount: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ["pending", "approved", "rejected"],
    default: "pending",
  },
  ssLink: { type: String, default: "" },
  method: { type: String, enum: ["upi", "qr", "stripe"], default: "qr" },
});

const CashoutSchema = new Schema<ICashout>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  qrLink: { type: String, default: "" },
  upiId: { type: String, default: "" },
  stripeId: { type: String, default: "" },
  cashouts: [CashoutRequestSchema],
  updatedAt: { type: Date, default: Date.now },
});

export const Cashout =
  mongoose.models.Cashout ||
  mongoose.model<ICashout>("Cashout", CashoutSchema);
