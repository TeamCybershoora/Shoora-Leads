import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  googleId?: string;
  isVerified: boolean;
  role: "user" | "admin";
  avatar?: string;
  phone?: string;
  address?: string;
  bio?: string;
  failedLoginAttempts: number;
  lockUntil?: Date;
  createdAt: Date;
  updatedAt: Date;
  lastLogin?: Date;
  status: "active" | "inactive" | "banned";
}

const UserSchema: Schema<IUser> = new Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String },
    googleId: { type: String },
    isVerified: { type: Boolean, default: false }, // OTP verify hone ke baad true hoga
    role: { type: String, enum: ["user", "admin", "superadmin"], default: "user" },
    avatar: { type: String },
    phone: { type: String },
    address: { type: String },
    bio: { type: String },
    failedLoginAttempts: { type: Number, default: 0 },
    lockUntil: { type: Date },
    lastLogin: { type: Date },
    status: {
      type: String,
      enum: ["active", "inactive", "banned"],
      default: "active",
    },
  },
  { timestamps: true }
);

// Prevent model overwrite in dev (Next.js hot reload fix)
const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
