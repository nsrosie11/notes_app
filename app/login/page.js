"use client";
export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-white">
            <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md border border-pink-200">
                <h1 className="text-2xl font-bold mb-6 text-center text-pink-500">
                    Welcome Back
                </h1>

                <form 
                    className="space-y-4"
                    onSubmit={(e) => {
                      e.preventDefault();
                      window.location.href = '/notes';
                    }}
                    >
                    <div>
                        <label className="block text-sm font-medium text-pink-600">Email</label>
                        <input
                            type="email"
                            className="w-full px-3 py-2 border border-pink-200 placeholder-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 text-black"
                            placeholder="Enter your email"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1 text-pink-600">Password</label>
                        <input
                            type="password"
                            className="w-full px-3 py-2 border border-pink-200 placeholder-pink-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 text-black"
                            placeholder="Enter your password"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-pink-400 text-white py-2 rounded-lg hover:bg-pink-500 transition">Login</button>
                </form>

                <p className="text-center text-sm mt-4 text-pink-600">
                    Dont have an account?{" "}
                    <a href="/register" className="text-pink-500 hover:underline">Register</a>
                </p>
        </div>
    </div>
    )
}