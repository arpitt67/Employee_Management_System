"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
    const router = useRouter();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSignup = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/usersignup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ name, email, password }),
            });

            const data = await res.json();

            if (res.ok && data.success) {
                alert("Signup successful! Please login.");
                router.push("/login"); // redirect to login page after signup
            } else {
                setError(data.message || "Signup failed");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            {/* Signup Box */}
            <div className="bg-gradient-to-r from-indigo-500 to-purple-500 shadow-xl rounded-2xl p-8 w-full max-w-md text-white">
                <h2 className="text-3xl font-bold mb-6 text-center">Create Account</h2>

                {/* Error Message */}
                {error && (
                    <p className="mb-4 text-sm text-red-200 bg-red-600/40 p-2 rounded text-center">
                        {error}
                    </p>
                )}

                {/* Signup Form */}
                <form onSubmit={handleSignup} className="space-y-5">
                    <div>
                        <label className="block mb-2 font-medium">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            placeholder="John Doe"
                            className="w-full px-4 py-2 border rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-yellow-300"
                        />
                    </div>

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
                        {loading ? "Signing up..." : "Sign Up"}
                    </button>
                </form>

                {/* Extra Links */}
                <p className="text-center text-sm mt-6">
                    Already have an account?{" "}
                    <Link href={"/login"} className="text-yellow-200 hover:underline">
                        Login
                    </Link>
                </p>
            </div>
        </div>
    );
}


