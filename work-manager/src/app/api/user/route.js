
import { connectDB } from "@/helper/db";
import { User } from "@/models/user";
import { NextRequest, NextResponse } from "next/server"
connectDB();
export async function GET(request) {

    // const user = [{
    //     name: "Ram",
    //     age: 24,
    //     job_title: "Devloper"
    // },
    // {
    //     name: "Hari",
    //     age: 26,
    //     job_title: "Tester",
    // },
    // {
    //     name: "Aman",
    //     age: 22,
    //     job_title: "Mnager",
    // }
    // ]

    // return NextResponse.json(user);
    let users = [];
    try {
        users = await User.find();

    }
    catch (error) {
        console.log(error);
        return NextResponse.json({
            message: "Failed tofetch user...",
        });
    }
    return NextResponse.json(users);



}
export async function POST(request) {

    const { name, email, password, is_admin } = await request.json();
    const user = new User({
        name,
        email,
        password,
        is_admin,
    });

    try {
        const created_user = await user.save();
        const response = NextResponse.json(created_user, {
            status: 201,
        });
        return response;
    }
    catch (error) {
        return NextResponse.json({
            message: "failed to create user",
            status: false,
        });
    }




}

export function PUT() {

}
export function DELETE(request) {
    console.log("delete appi called");
    return NextResponse.json(
        { message: "Deleted", status: "true" },
        { status: 201, statusText: "status text" },);

}



