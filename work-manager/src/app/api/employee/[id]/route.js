

import { NextResponse } from "next/server";
import { connectDB } from "@/helper/db";
import { User } from "@/models/user";

connectDB();

export async function DELETE(request, { params }) {
    const { id } = params;
    console.log("Deleting user with id:", id);

    try {
        const deletedUser = await User.findByIdAndDelete(id);

        if (!deletedUser) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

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



// export async function PUT(request, { params }) {
//     const { id } = params;
//     console.log("update api is called");

//     try {
//         // Parse JSON body from request
//         const body = await request.json();
//         const { name, email, password, is_admin } = body;

//         // Find user by ID and update
//         const updatedUser = await User.findById(id);

//         if (!updatedUser) {
//             return NextResponse.json(
//                 { success: false, message: "User not found" },
//                 { status: 404 }
//             );
//         }

//         return NextResponse.json(
//             { success: true, message: "User updated successfully", user: updatedUser },
//             { status: 200 }
//         );
//     } catch (error) {
//         console.error(error);
//         return NextResponse.json(
//             { success: false, message: "Failed to update user", error: error.message },
//             { status: 500 }
//         );
//     }
// }


export async function PUT(request, { params }) {
    const { id } = params;
    console.log("update api is called for id:", id);

    try {
        // Parse JSON body
        const body = await request.json();
        const { name, email, password, is_admin } = body;

        // Update user directly
        const updatedUser = await User.findByIdAndUpdate(
            id,
            { name, email, password, is_admin },
            { new: true } // return updated document
        );

        if (!updatedUser) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        return NextResponse.json(
            { success: true, message: "User updated successfully", user: updatedUser },
            { status: 200 }
        );
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { success: false, message: "Failed to update user", error: error.message },
            { status: 500 }
        );
    }
}


