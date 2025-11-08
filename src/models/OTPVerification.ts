import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOtpVerification extends Document {
  email: string;
  otp: string;
  createdAt: Date;
}

const OtpSchema: Schema<IOtpVerification> = new Schema(
  {
    email: { type: String, required: true, lowercase: true },
    otp: { type: String, required: true },
    createdAt: { type: Date, default: Date.now, expires: 300 }, // 300 sec = 5 min
  },
  { timestamps: true }
);

// ✅ TTL index: after 5 min of createdAt, doc will auto-delete
// No need for otpExpiry field

const OtpVerification: Model<IOtpVerification> =
  mongoose.models.OtpVerification ||
  mongoose.model<IOtpVerification>("OtpVerification", OtpSchema);

export default OtpVerification;
