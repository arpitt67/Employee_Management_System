// app/api/signup/route.js
import { connectDB } from "@/helper/db";
import { NextResponse } from "next/server";
import { User } from "@/models/user";
// import connectDB from "@/helper/db";
// import User from "@/models/user";

export async function POST(request) {
    try {
        const { name, email, password } = await request.json();

        if (!name || !email || !password) {
            return NextResponse.json(
                { success: false, message: "Missing name/email/password" },
                { status: 400 }
            );
        }

        // Connect to DB
        await connectDB();

        // Check if email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json(
                { success: false, message: "Email already registered" },
                { status: 400 }
            );
        }

        // Create user with plain password
        const newUser = await User.create({
            name,
            email,
            password,
            is_admin: false,
        });

        return NextResponse.json(
            {
                success: true,
                message: "Signup successful",
                user: {
                    id: newUser._id,
                    name: newUser.name,
                    email: newUser.email,
                    is_admin: newUser.is_admin,
                },
            },
            { status: 201 }
        );
    } catch (err) {
        console.error("Signup error:", err);
        return NextResponse.json(
            { success: false, message: "Server error", error: err.message },
            { status: 500 }
        );
    }
}
