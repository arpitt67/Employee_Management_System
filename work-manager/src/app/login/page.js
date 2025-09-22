// import React from 'react'

// export const metadata = {
//     title: "Login Page"
// };
// const LoginPage = () => {
//     return (
//         <div>Login Page</div>
//     )
// }

// export default LoginPage
// good this one*************
// "use client";
// import { useState } from "react";
// import { useRouter } from "next/navigation";

// export default function LoginPage() {
//     const router = useRouter();
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false);

//     const handleLogin = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError("");

//         try {
//             const res = await fetch("/api/userlogin", {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json",
//                 },
//                 body: JSON.stringify({ email, password }),
//             });

//             const data = await res.json();

//             if (res.ok) {
//                 alert("Login successful!");
//                 router.push("/dashboard");
//             } else {
//                 setError(data.message || "Invalid credentials");
//             }
//         } catch (err) {
//             setError("Something went wrong. Please try again.");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="flex items-center justify-center min-h-screen bg-gray-100">
//             {/* Login Box with Color */}
//             <div className="bg-gradient-to-r from-indigo-500 to-purple-500 shadow-xl rounded-2xl p-8 w-full max-w-md text-white">
//                 {/* Title */}
//                 <h2 className="text-3xl font-bold mb-6 text-center">
//                     Employee Login
//                 </h2>

//                 {/* Error Message */}
//                 {error && (
//                     <p className="mb-4 text-sm text-red-200 bg-red-600/40 p-2 rounded text-center">
//                         {error}
//                     </p>
//                 )}

//                 {/* Login Form */}
//                 <form onSubmit={handleLogin} className="space-y-5">
//                     <div>
//                         <label className="block mb-2 font-medium">Email Address</label>
//                         <input
//                             type="email"
//                             value={email}
//                             onChange={(e) => setEmail(e.target.value)}
//                             required
//                             placeholder="you@example.com"
//                             className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-yellow-300"
//                         />
//                     </div>

//                     <div>
//                         <label className="block mb-2 font-medium">Password</label>
//                         <input
//                             type="password"
//                             value={password}
//                             onChange={(e) => setPassword(e.target.value)}
//                             required
//                             placeholder="••••••••"
//                             className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-yellow-300"
//                         />
//                     </div>

//                     <button
//                         type="submit"
//                         disabled={loading}
//                         className="w-full bg-yellow-400 text-black py-2 rounded-lg font-semibold hover:bg-yellow-500 transition duration-200"
//                     >
//                         {loading ? "Logging in..." : "Login"}
//                     </button>
//                 </form>

//                 {/* Extra Links */}
//                 <p className="text-center text-sm mt-6">
//                     Don’t have an account?{" "}
//                     <a href="/signup" className="text-yellow-200 hover:underline">
//                         Sign up
//                     </a>
//                 </p>
//             </div>
//         </div>
//     );
// }

"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/userlogin", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (res.ok && data.success) {
                alert("Login successful!");
                //  Redirect based on role
                router.push(data.redirectUrl);
            } else {
                setError(data.message || "Invalid credentials");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            {/* Login Box */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 shadow-xl rounded-2xl p-8 w-full max-w-md text-white">
                <h2 className="text-3xl font-bold mb-6 text-center">Login</h2>

                {/* Error Message */}
                {error && (
                    <p className="mb-4 text-sm text-red-200 bg-red-600/40 p-2 rounded text-center">
                        {error}
                    </p>
                )}

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="block mb-2 font-medium">Email Address</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder="you@example.com"
                            className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-yellow-300"
                        />
                    </div>

                    <div>
                        <label className="block mb-2 font-medium">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder="••••••••"
                            className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-yellow-300"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-yellow-400 text-black py-2 rounded-lg font-semibold hover:bg-yellow-500 transition duration-200"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                {/* Extra Links */}
                <p className="text-center text-sm mt-6">
                    Don’t have an account?{" "}
                    <Link href="/signup" className="text-yellow-200 hover:underline">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    );
}

