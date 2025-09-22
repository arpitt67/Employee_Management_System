import { NextResponse } from "next/server";
import { connectDB } from "@/helper/db";
import { User } from "@/models/user";
await connectDB();
export async function GET(request) {
    try {

        const users = await User.find();
        return NextResponse.json({ success: true, users }); // ✅ wrap in success
    } catch (error) {
        console.error(error);
        return NextResponse.json({ success: false, message: "Failed to fetch users" });
    }
}


export async function POST(request) {
    try {
        // Parse incoming request body
        const body = await request.json();
        const { name, email, password, is_admin } = body;

        // ✅ Check if user already exists (unique email)
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json(
                { success: false, message: "Email already registered" },
                { status: 400 }
            );
        }

        // ✅ Create new user
        const newUser = new User({
            name,
            email,
            password, // 👉 you can hash this later if needed
            is_admin: is_admin || false,
        });

        await newUser.save();

        return NextResponse.json(
            { success: true, message: "User created successfully", user: newUser },
            { status: 201 }
        );
    } catch (error) {
        console.error("POST /api/employee error:", error);
        return NextResponse.json(
            { success: false, message: "Failed to create user", error: error.message },
            { status: 500 }
        );
    }
}

export async function DELETE(request, { params }) {
    const { id } = params;
    try {
        const deleted_User = User.findByIdAndDelete(id);
        if (!deleted_User) {
            // If no user found
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }
        // Return success response
        return NextResponse.json(
            { success: true, message: "User deleted successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { success: false, message: "Failed to delete user", error: error.message },
            { status: 500 }
        );
    }
}