import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader) return NextResponse.json({ message: "No token" }, { status: 401 });

    const token = authHeader.split(" ")[1];
    const decoded: any = jwt.verify(token, process.env.JWT_SECRET!);

    // If user not approved, deny access
    if (!decoded) return NextResponse.json({ message: "Invalid token" }, { status: 403 });

    return NextResponse.json({
      books: [
        { id: 1, title: "Atomic Habits" },
        { id: 2, title: "Deep Work" },
        { id: 3, title: "Clean Code" },
      ],
    });
  } catch (err) {
    return NextResponse.json({ message: "Access denied" }, { status: 403 });
  }
}
