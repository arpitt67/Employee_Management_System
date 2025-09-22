"use client";

export default function ContactPage() {
    return (
        <div
            className="h-screen w-screen flex items-center justify-center text-white"
            style={{
                backgroundImage: "url('/contact.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="bg-black bg-opacity-60 p-8 rounded-2xl shadow-lg max-w-lg text-center">
                <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
                <p className="mb-2">We’d love to hear from you!</p>
                <p className="mb-2">
                    <strong>Email:</strong> nietarpit@gmail.com
                </p>
                <p className="mb-2">
                    <strong>Phone:</strong> 9999999999
                </p>

                <div className="mt-4 text-sm space-y-1">
                    <p><strong>Developer:</strong> Mr Arpit</p>
                    <p><strong>Domain:</strong> PHP CodeIgniter 4, React.js, Next.js,</p>
                    <p>MEAN Stack & MERN Stack Websites</p>
                </div>
            </div>
        </div>
    );
}
