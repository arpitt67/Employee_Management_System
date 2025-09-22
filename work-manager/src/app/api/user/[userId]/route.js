import { User } from "@/models/user";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request, { params }) {
    const { userId } = params;
    console.log(userId);
    console.log("method is: " + request.method);

    try {
        const uuser = await User.findById(userId);
        return NextResponse.json(uuser);
    }

    catch (error) {
        console.log(error);
        return NextResponse.json({
            message: "Failed to fetch user by id..",
        })
    }
    // return NextResponse.json({
    //     message: "delete api testing"
    // },);

}

export async function PUT(request, { params }) {
    const { userId } = params;
    const { name, password, is_admin } = await request.json();
    try {
        const user = await User.findById(userId);
        user.name = name;
        user.password = password;
        user.is_admin = is_admin;
        const updated_user = await user.save();
        return NextResponse.json(updated_user);
    }
    catch (error) {
        return NextResponse.json({
            message: "Failed to update user..",
        });
    }
}

export async function DELETE(request, { params }) {
    const { userId } = params;

    try {
        await User.deleteOne({
            _id: userId,
        });
        return NextResponse.json({
            message: "User Deleted !",
        });
    }
    catch (error) {
        console.log(error);
        return NextResponse.json({
            message: "error in deleting user"
        });
    }
}


