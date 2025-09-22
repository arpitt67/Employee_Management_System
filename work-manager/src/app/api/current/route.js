import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET(request) {
  try {
    // get token from cookie
    const token = request.cookies.get("loginToken")?.value;

    if (!token) {
      return NextResponse.json({ success: false, message: "Not authenticated" }, { status: 401 });
    }

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_KEY);

    return NextResponse.json({
      success: true,
      user: decoded,  // contains { _email, name }
    });
  } catch (err) {
    return NextResponse.json({ success: false, message: "Invalid token" }, { status: 401 });
  }
}
