// import React from 'react'

// const page = () => {
//     return (
//         <div>Empl Dash page</div>
//     )
// }

// export default page

"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function EmployeeDashboard() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();





    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await fetch("/api/current");
                const data = await res.json();

                if (res.ok && data.success) {
                    setUser(data.user);
                } else {
                    console.error(data.message);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const handleLogout = async () => {
        const resp = await fetch('api/userlogout', { method: "POST" });
        if (resp.ok) {
            router.push("/");

        }

    }



    if (loading) return <p>Loading...</p>;
    if (!user) return <p>Not authenticated</p>;

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4">Employee Dashboard</h1>
            <p>Welcome, {user.name}!</p>
            <p>Email: {user._email}</p>

            <button
                onClick={handleLogout}
                className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
                Logout
            </button>

        </div>
    );
}
