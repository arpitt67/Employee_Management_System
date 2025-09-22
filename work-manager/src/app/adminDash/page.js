

// "use client";

// import { useState, useEffect } from "react";

// export default function AdminDashboard() {
//     const [mounted, setMounted] = useState(false);
//     const [users, setUsers] = useState([]);
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [editingId, setEditingId] = useState(null);
//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false);

//     useEffect(() => {
//         setMounted(true);
//         fetchUsers();
//     }, []);

//     const fetchUsers = async () => {
//         try {
//             const res = await fetch("/api/employee");
//             if (!res.ok) throw new Error("Failed to fetch users");
//             const data = await res.json();
//             if (data.success) setUsers(data.users);
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     const handleAddOrEdit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError("");

//         try {
//             const method = editingId ? "PUT" : "POST";
//             const url = editingId ? `/api/users/${editingId}` : "/api/users";

//             const res = await fetch(url, {
//                 method,
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ name, email, password, is_admin: false }),
//             });

//             const data = await res.json();

//             if (data.success) {
//                 fetchUsers();
//                 setName("");
//                 setEmail("");
//                 setPassword("");
//                 setEditingId(null);
//             } else {
//                 setError(data.message || "Something went wrong");
//             }
//         } catch (err) {
//             setError("Server error");
//         } finally {
//             setLoading(false);
//         }
//     };

//     const handleEdit = (user) => {
//         setName(user.name);
//         setEmail(user.email);
//         setPassword(user.password);
//         setEditingId(user._id);
//     };

//     // const handleDelete = async (id) => {
//     //     if (!confirm("Are you sure you want to delete this user?")) return;
//     //     try {
//     //         const res = await fetch(`/api/employee/${id}`, { method: "DELETE" });
//     //         const data = await res.json();
//     //         if (data.success) fetchUsers();
//     //     } catch (err) {
//     //         console.error(err);
//     //     }
//     // };


//     const handleDelete = async (id) => {
//         if (!confirm("Are you sure you want to delete this user?")) return;
//         try {
//             const res = await fetch(`/api/employee/${id}`, { method: "DELETE" });
//             const data = await res.json();
//             if (data.success) fetchUsers();
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     if (!mounted) return null;

//     return (
//         <div className="p-8">
//             {/* Navbar */}
//             <nav className="flex justify-between mb-6 bg-gray-800 p-4 text-white rounded">
//                 <h1 className="font-bold text-xl">Admin Dashboard</h1>
//                 <div className="space-x-4">
//                     <button onClick={fetchUsers} className="bg-blue-500 px-3 py-1 rounded">
//                         Show Employees
//                     </button>
//                     <button
//                         onClick={() => { setName(""); setEmail(""); setPassword(""); setEditingId(null); }}
//                         className="bg-green-500 px-3 py-1 rounded"
//                     >
//                         Add Employee
//                     </button>
//                 </div>
//             </nav>

//             {/* Add/Edit User Form */}
//             <form onSubmit={handleAddOrEdit} className="mb-6 flex gap-2 flex-wrap">
//                 <input
//                     type="text"
//                     placeholder="Name"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     className="border p-2 rounded"
//                     required
//                 />
//                 <input
//                     type="email"
//                     placeholder="Email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     className="border p-2 rounded"
//                     required
//                 />
//                 <input
//                     type="text"
//                     placeholder="Password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     className="border p-2 rounded"
//                     required
//                 />
//                 <button
//                     type="submit"
//                     className="bg-yellow-500 px-4 py-2 rounded text-white"
//                     disabled={loading}
//                 >
//                     {editingId ? "Update" : "Add"}
//                 </button>
//             </form>
//             {error && <p className="text-red-500 mb-4">{error}</p>}

//             {/* Users Table */}
//             <table className="w-full border">
//                 <thead>
//                     <tr className="bg-gray-200">
//                         <th className="p-2 border">Name</th>
//                         <th className="p-2 border">Email</th>
//                         <th className="p-2 border">Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {users.length === 0 && (
//                         <tr>
//                             <td colSpan="3" className="p-2 text-center">No employees found</td>
//                         </tr>
//                     )}
//                     {users.map((user) => (
//                         <tr key={user._id}>
//                             <td className="p-2 border">{user.name}</td>
//                             <td className="p-2 border">{user.email}</td>
//                             <td className="p-2 border space-x-2">
//                                 <button
//                                     className="bg-blue-500 px-2 py-1 text-white rounded"
//                                     onClick={() => handleEdit(user)}
//                                 >
//                                     Edit
//                                 </button>
//                                 <button
//                                     className="bg-red-500 px-2 py-1 text-white rounded"
//                                     onClick={() => handleDelete(user._id)}
//                                 >
//                                     Delete
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// }

// "use client";

// import { useState, useEffect } from "react";

// export default function AdminDashboard() {
//     const [mounted, setMounted] = useState(false);
//     const [users, setUsers] = useState([]);
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [editingId, setEditingId] = useState(null);
//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false);

//     useEffect(() => {
//         setMounted(true);
//         fetchUsers();
//     }, []);

//     const fetchUsers = async () => {
//         try {
//             const res = await fetch("/api/employee");
//             if (!res.ok) throw new Error("Failed to fetch users");
//             const data = await res.json();
//             if (data.success) setUsers(data.users);
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     // ---------------- Add ----------------
//     const handleAdd = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError("");

//         try {
//             const res = await fetch("/api/users", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ name, email, password, is_admin: false }),
//             });

//             const data = await res.json();
//             if (data.success) {
//                 fetchUsers();
//                 setName("");
//                 setEmail("");
//                 setPassword("");
//             } else {
//                 setError(data.message || "Something went wrong");
//             }
//         } catch (err) {
//             setError("Server error");
//         } finally {
//             setLoading(false);
//         }
//     };

//     // ---------------- Edit ----------------
//     const handleEdit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError("");

//         try {
//             const res = await fetch(`/api/users/${id}`, {
//                 method: "PUT",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ name, email, password, is_admin: false }),
//             });

//             const data = await res.json();
//             if (data.success) {
//                 fetchUsers();
//                 setName("");
//                 setEmail("");
//                 setPassword("");
//                 setEditingId(null);
//             } else {
//                 setError(data.message || "Something went wrong");
//             }
//         } catch (err) {
//             setError("Server error");
//         } finally {
//             setLoading(false);
//         }
//     };

//     const startEdit = (user) => {
//         setName(user.name);
//         setEmail(user.email);
//         setPassword(user.password);
//         setEditingId(user._id);
//     };

//     const handleDelete = async (id) => {
//         if (!confirm("Are you sure you want to delete this user?")) return;
//         try {
//             const res = await fetch(`/api/employee/${id}`, { method: "DELETE" });
//             const data = await res.json();
//             if (data.success) fetchUsers();
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     if (!mounted) return null;

//     return (
//         <div className="p-8">
//             {/* Navbar */}
//             <nav className="flex justify-between mb-6 bg-gray-800 p-4 text-white rounded">
//                 <h1 className="font-bold text-xl">Admin Dashboard</h1>
//                 <div className="space-x-4">
//                     <button onClick={fetchUsers} className="bg-blue-500 px-3 py-1 rounded">
//                         Show Employees
//                     </button>
//                     <button
//                         onClick={() => {
//                             setName("");
//                             setEmail("");
//                             setPassword("");
//                             setEditingId(null);
//                         }}
//                         className="bg-green-500 px-3 py-1 rounded"
//                     >
//                         Add Employee
//                     </button>
//                 </div>
//             </nav>

//             {/* Add/Edit Form */}
//             <form
//                 onSubmit={editingId ? handleEdit : handleAdd}
//                 className="mb-6 flex gap-2 flex-wrap"
//             >
//                 <input
//                     type="text"
//                     placeholder="Name"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     className="border p-2 rounded"
//                     required
//                 />
//                 <input
//                     type="email"
//                     placeholder="Email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     className="border p-2 rounded"
//                     required
//                 />
//                 <input
//                     type="text"
//                     placeholder="Password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     className="border p-2 rounded"
//                     required
//                 />
//                 <button
//                     type="submit"
//                     className="bg-yellow-500 px-4 py-2 rounded text-white"
//                     disabled={loading}
//                 >
//                     {editingId ? "Update" : "Add"}
//                 </button>
//             </form>

//             {error && <p className="text-red-500 mb-4">{error}</p>}

//             {/* Users Table */}
//             <table className="w-full border">
//                 <thead>
//                     <tr className="bg-gray-200">
//                         <th className="p-2 border">Name</th>
//                         <th className="p-2 border">Email</th>
//                         <th className="p-2 border">Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {users.length === 0 && (
//                         <tr>
//                             <td colSpan="3" className="p-2 text-center">
//                                 No employees found
//                             </td>
//                         </tr>
//                     )}
//                     {users.map((user) => (
//                         <tr key={user._id}>
//                             <td className="p-2 border">{user.name}</td>
//                             <td className="p-2 border">{user.email}</td>
//                             <td className="p-2 border space-x-2">
//                                 <button
//                                     className="bg-blue-500 px-2 py-1 text-white rounded"
//                                     onClick={() => startEdit(user)}
//                                 >
//                                     Edit
//                                 </button>
//                                 <button
//                                     className="bg-red-500 px-2 py-1 text-white rounded"
//                                     onClick={() => handleDelete(user._id)}
//                                 >
//                                     Delete
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// }


// "use client";

// import { useState, useEffect } from "react";

// export default function AdminDashboard() {
//     const [mounted, setMounted] = useState(false);
//     const [users, setUsers] = useState([]);
//     const [name, setName] = useState("");
//     const [email, setEmail] = useState("");
//     const [password, setPassword] = useState("");
//     const [id, setEditingId] = useState(null);
//     const [error, setError] = useState("");
//     const [loading, setLoading] = useState(false);

//     useEffect(() => {
//         setMounted(true);
//         fetchUsers();
//     }, []);

//     const fetchUsers = async () => {
//         try {
//             const res = await fetch("/api/employee");
//             if (!res.ok) throw new Error("Failed to fetch users");
//             const data = await res.json();
//             if (data.success) setUsers(data.users);
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     // ---------------- Add ----------------
//     const handleAdd = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError("");

//         try {
//             const res = await fetch("/api/users", {
//                 method: "POST",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ name, email, password, is_admin: false }),
//             });

//             const data = await res.json();
//             if (data.success) {
//                 fetchUsers();
//                 setName("");
//                 setEmail("");
//                 setPassword("");
//             } else {
//                 setError(data.message || "Something went wrong");
//             }
//         } catch (err) {
//             setError("Server error");
//         } finally {
//             setLoading(false);
//         }
//     };

//     // ---------------- Edit ----------------
//     const handleEdit = async (e) => {
//         e.preventDefault();
//         setLoading(true);
//         setError("");

//         try {
//             // Use editingId in the dynamic route
//             const res = await fetch(`/api/employee/${id}`, {
//                 method: "PUT",
//                 headers: { "Content-Type": "application/json" },
//                 body: JSON.stringify({ name, email, password, is_admin: false }),
//             });

//             const data = await res.json();
//             if (data.success) {
//                 fetchUsers();
//                 setName("");
//                 setEmail("");
//                 setPassword("");
//                 setEditingId(null);
//             } else {
//                 setError(data.message || "Something went wrong");
//             }
//         } catch (err) {
//             setError("Server error");
//         } finally {
//             setLoading(false);
//         }
//     };

//     const startEdit = (user) => {
//         setName(user.name);
//         setEmail(user.email);
//         setPassword(user.password);
//         setEditingId(user._id); // This will be used as [id] in API
//     };

//     const handleDelete = async (id) => {
//         if (!confirm("Are you sure you want to delete this user?")) return;
//         try {
//             const res = await fetch(`/api/employee/${id}`, { method: "DELETE" });
//             const data = await res.json();
//             if (data.success) fetchUsers();
//         } catch (err) {
//             console.error(err);
//         }
//     };

//     if (!mounted) return null;

//     return (
//         <div className="p-8">
//             {/* Navbar */}
//             <nav className="flex justify-between mb-6 bg-gray-800 p-4 text-white rounded">
//                 <h1 className="font-bold text-xl">Admin Dashboard</h1>
//                 <div className="space-x-4">
//                     <button onClick={fetchUsers} className="bg-blue-500 px-3 py-1 rounded">
//                         Show Employees
//                     </button>
//                     <button
//                         onClick={() => {
//                             setName("");
//                             setEmail("");
//                             setPassword("");
//                             setEditingId(null);
//                         }}
//                         className="bg-green-500 px-3 py-1 rounded"
//                     >
//                         Add Employee
//                     </button>
//                 </div>
//             </nav>

//             {/* Add/Edit Form */}
//             <form
//                 onSubmit={id ? handleEdit : handleAdd}
//                 className="mb-6 flex gap-2 flex-wrap"
//             >
//                 <input
//                     type="text"
//                     placeholder="Name"
//                     value={name}
//                     onChange={(e) => setName(e.target.value)}
//                     className="border p-2 rounded"
//                     required
//                 />
//                 <input
//                     type="email"
//                     placeholder="Email"
//                     value={email}
//                     onChange={(e) => setEmail(e.target.value)}
//                     className="border p-2 rounded"
//                     required
//                 />
//                 <input
//                     type="text"
//                     placeholder="Password"
//                     value={password}
//                     onChange={(e) => setPassword(e.target.value)}
//                     className="border p-2 rounded"
//                     required
//                 />
//                 <button
//                     type="submit"
//                     className="bg-yellow-500 px-4 py-2 rounded text-white"
//                     disabled={loading}
//                 >
//                     {id ? "Update" : "Add"}
//                 </button>
//             </form>

//             {error && <p className="text-red-500 mb-4">{error}</p>}

//             {/* Users Table */}
//             <table className="w-full border">
//                 <thead>
//                     <tr className="bg-gray-200">
//                         <th className="p-2 border">Name</th>
//                         <th className="p-2 border">Email</th>
//                         <th className="p-2 border">Actions</th>
//                     </tr>
//                 </thead>
//                 <tbody>
//                     {users.length === 0 && (
//                         <tr>
//                             <td colSpan="3" className="p-2 text-center">
//                                 No employees found
//                             </td>
//                         </tr>
//                     )}
//                     {users.map((user) => (
//                         <tr key={user._id}>
//                             <td className="p-2 border">{user.name}</td>
//                             <td className="p-2 border">{user.email}</td>
//                             <td className="p-2 border space-x-2">
//                                 <button
//                                     className="bg-blue-500 px-2 py-1 text-white rounded"
//                                     onClick={() => startEdit(user)}
//                                 >
//                                     Edit
//                                 </button>
//                                 <button
//                                     className="bg-red-500 px-2 py-1 text-white rounded"
//                                     onClick={() => handleDelete(user._id)}
//                                 >
//                                     Delete
//                                 </button>
//                             </td>
//                         </tr>
//                     ))}
//                 </tbody>
//             </table>
//         </div>
//     );
// }



"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";


export default function AdminDashboard() {
    const [mounted, setMounted] = useState(false);
    const [users, setUsers] = useState([]);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [id, setId] = useState(null); // store editing user id
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();


    useEffect(() => {
        setMounted(true);
        fetchUsers();
    }, []);


    const handleLogout = async () => {
        const resp = await fetch('api/userlogout', { method: "POST" });
        if (resp.ok) {
            router.push("/");

        }

    }



    const fetchUsers = async () => {
        try {
            const res = await fetch("/api/employee");
            if (!res.ok) throw new Error("Failed to fetch users");
            const data = await res.json();
            if (data.success) setUsers(data.users);
        } catch (err) {
            console.error(err);
        }
    };

    // ---------------- Add ----------------
    const handleAdd = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch("/api/employee", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password, is_admin: false }),
            });

            const data = await res.json();
            if (data.success) {
                fetchUsers();
                setName("");
                setEmail("");
                setPassword("");
            } else {
                setError(data.message || "Something went wrong");
            }
        } catch (err) {
            setError("Server error");
        } finally {
            setLoading(false);
        }
    };

    // ---------------- Update ----------------
    const handleEdit = async (e) => {
        e.preventDefault();
        if (!id) return;

        setLoading(true);
        setError("");




        try {
            const res = await fetch(`/api/employee/${id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password, is_admin: false }),
            });

            const data = await res.json();
            if (data.success) {
                fetchUsers();
                setName("");
                setEmail("");
                setPassword("");
                setId(null);
            } else {
                setError(data.message || "Something went wrong");
            }
        } catch (err) {
            setError("Server error");
        } finally {
            setLoading(false);
        }
    };

    const startEdit = (user) => {
        setName(user.name);
        setEmail(user.email);
        setPassword(user.password);
        setId(user._id); // pass to [id] route
    };

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this user?")) return;
        try {
            const res = await fetch(`/api/employee/${id}`, { method: "DELETE" });
            const data = await res.json();
            if (data.success) fetchUsers();
        } catch (err) {
            console.error(err);
        }
    };

    if (!mounted) return null;

    return (
        <div className="p-8">
            {/* Navbar */}
            <nav className="flex justify-between mb-6 bg-gray-800 p-4 text-white rounded">
                <h1 className="font-bold text-xl">Admin Dashboard</h1>
                <div className="space-x-4">
                    <button onClick={fetchUsers} className="bg-blue-500 px-3 py-1 rounded">
                        Show Employees
                    </button>
                    <button
                        onClick={() => {
                            setName("");
                            setEmail("");
                            setPassword("");
                            setId(null);
                        }}
                        className="bg-green-500 px-3 py-1 rounded"
                    >
                        Add Employee
                    </button>

                    <button
                        onClick={handleLogout}

                        className="mt-4 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                    >
                        Logout
                    </button>




                </div>
            </nav>

            {/* Add/Edit Form */}
            <form
                onSubmit={id ? handleEdit : handleAdd}
                className="mb-6 flex gap-2 flex-wrap"
            >
                <input
                    type="text"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="border p-2 rounded"
                    required
                />
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-2 rounded"
                    required
                />
                <input
                    type="text"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border p-2 rounded"
                    required
                />
                <button
                    type="submit"
                    className="bg-yellow-500 px-4 py-2 rounded text-white"
                    disabled={loading}
                >
                    {id ? "Update" : "Add"}
                </button>
            </form>

            {error && <p className="text-red-500 mb-4">{error}</p>}

            {/* Users Table */}
            <table className="w-full border">
                <thead>
                    <tr className="bg-gray-200">
                        <th className="p-2 border">Name</th>
                        <th className="p-2 border">Email</th>
                        <th className="p-2 border">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {users.length === 0 && (
                        <tr>
                            <td colSpan="3" className="p-2 text-center">
                                No employees found
                            </td>
                        </tr>
                    )}
                    {users.map((user) => (
                        <tr key={user._id}>
                            <td className="p-2 border">{user.name}</td>
                            <td className="p-2 border">{user.email}</td>
                            <td className="p-2 border space-x-2">
                                <button
                                    className="bg-blue-500 px-2 py-1 text-white rounded"
                                    onClick={() => startEdit(user)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="bg-red-500 px-2 py-1 text-white rounded"
                                    onClick={() => handleDelete(user._id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
