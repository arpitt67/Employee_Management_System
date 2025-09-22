// export const metadata = {
//     title: "About:Number 1 Company"
// };
// export default function About() {
//     return (
//         <div>
//             <h1> This is about page</h1>
//         </div>
//     )
// }

"use client";
// export const metadata = {
//     title: "About:Number 1 Company"
// };
import Image from "next/image";

export default function About() {
    return (
        <div className="relative min-h-screen flex items-center justify-center text-white">
            {/* Background Image */}
            <Image
                src="/backgr.jpg"   // ✅ correct file name
                alt="Background"
                fill
                className="object-cover z-0"
                priority
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 z-10"></div>

            {/* Content */}
            <div className="relative z-20 max-w-2xl p-8 text-center">
                <h1 className="text-4xl font-bold mb-6">About Us</h1>
                <p className="mb-4 text-lg">
                    <strong>Abc Employee Management Company</strong> is based in{" "}
                    <strong>Noida</strong>. We specialize in modern employee management
                    systems, providing seamless solutions for businesses to handle their
                    workforce effectively.
                </p>
                <p className="mb-4 text-lg">
                    Our platform includes features like user authentication, employee
                    dashboards, admin panels, and advanced reporting. Everything is built
                    with cutting-edge technology to ensure security, reliability, and
                    scalability.
                </p>
                <p className="mb-4 text-lg">
                    At Abc Employee Management Company, we believe in empowering
                    organizations with simple, smart, and efficient digital tools.
                </p>
                <p className="text-sm mt-6 opacity-80">
                    © 2025 Abc Employee Management Company. All rights reserved.
                </p>
            </div>
        </div>
    );
}
