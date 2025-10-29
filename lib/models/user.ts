import mongoose, { Schema, model, models } from "mongoose";

interface IUser {
  name: string;
  email: string;
  password: string;
  role: string;      // "user" or "admin"
  approved: boolean; // admin approval
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "user" },
    approved: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const User = models.User || model<IUser>("User", userSchema);
export default User;
