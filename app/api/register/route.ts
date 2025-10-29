import { dbConnect } from "@/lib/mongodb";
import User from "@/lib/models/user";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    await dbConnect();
    const { name, email, password } = await req.json();

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: "User already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role: "user",
      approved: false,
    });

    return NextResponse.json({ message: "Registration successful, wait for admin approval" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Registration error" }, { status: 500 });
  }
}
