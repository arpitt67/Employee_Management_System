import { NextResponse } from "next/server";

export function GET(request, { params }) {


    // distrcutre of userId and postid->>
    const { userid, postid } = params;
    console.log("userId: " + userid);
    console.log("postId " + postid);
    // return NextResponse.json(params);

    return NextResponse.json({ mesage: "success" });
}