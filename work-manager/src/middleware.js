import { NextResponse } from 'next/server'
import { NextRequest } from 'next/server'

// This function can be marked `async` if using `await` inside
export function middleware(request) {
    // return NextResponse.redirect(new URL('/home', request.url))
    console.log("middleware called..." + request.nextUrl.pathname);

    const token = request.cookies.get("loginToken")?.value;

    if (!token) {
        // console.log("non auth user..");
        return NextResponse.redirect(new URL("/login", request.url));
    }
    else {
        console.log("auth user..");
    }
}

export const config = {
    // matcher: '/about/:path*',
    matcher: [
        // '/login',
        '/emplDash',
        '/adminDash'],
}