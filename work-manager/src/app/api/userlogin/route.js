// src/app/api/login/route.js
import { NextResponse } from "next/server";
import { User } from "@/models/user";
import { connectDB } from "@/helper/db";
import jwt from "jsonwebtoken";

export async function POST(request) {

    try {
        await connectDB();
        const { email, password } = await request.json();


        const user = await User.findOne({ email });

        if (!user) {
            return NextResponse.json(
                { message: "User not found" },
                { status: 404 }
            );
        }


        if (user.password !== password) {
            return NextResponse.json(
                { message: "Invalid password" },
                { status: 401 }
            );
        }


        // genrate jwt token
        const token = jwt.sign({
            _email: user.email,
            name: user.name,
        }, process.env.JWT_KEY)

        console.log("JWT token: " + token);

        // role based redirect url

        let redirectUrl = "/emplDash";
        if (user.is_admin) {
            redirectUrl = "/adminDash";

        }

        const resp = NextResponse.json(
            {
                success: true,
                message: "Login successful",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    is_admin: user.is_admin,
                },
                redirectUrl,
            },
            { status: 200 }
        );
        resp.cookies.set("loginToken", token, {
            expiresIn: "1d",
            httpOnly: true,

        });
        return resp;
    } catch (error) {
        return NextResponse.json(
            { message: "Server error", error: error.message },
            { status: 500 }
        );
    }
}
