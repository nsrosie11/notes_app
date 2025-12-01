"use client";
export default function RegisterPage() {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
          <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md border border-pink-200">
              <h1 className="text-2xl font-bold mb-6 text-center text-pink-500">
                  Create an Account
              </h1>
  
              <form 
                className="space-y-4"
                onSubmit={(e) => {
                  e.preventDefault();
                  window.location.href = '/login';
                }}
                >
                <div className="flex gap-4">
                  <div className="w-1/2">
                      <label className="block text-sm font-medium text-pink-600">Firt Name</label>
                      <input 
                      type="text"
                      className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 placeholder-pink-300 text-black"
                      placeholder="Your name"
                      />
                  </div>

                  <div className="w-1/2">
                      <label className="block text-sm font-medium text-pink-600">Last Name</label>
                      <input 
                      type="text"
                      className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 placeholder-pink-300 text-black"
                      placeholder="Your name"
                      />
                  </div>
                </div>

                  <div>
                      <label className="block text-sm font-medium text-pink-600">Email</label>
                      <input 
                      type="email"
                      className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 placeholder-pink-300 text-black"
                      placeholder="Enter your email"
                      />
                  </div>
  
                  <div>
                      <label className="block text-sm font-medium mb-1 text-pink-600">
                          Password
                      </label>
                      <input
                      type="password"
                      className="w-full px-3 py-2 border border-pink-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 placeholder-pink-300 text-black"
                      placeholder="Enter your password"
                      />
                  </div>
  
                  <button
                  type="submit"
                  className="w-full bg-pink-400 text-white py-2 rounded-lg hover:bg-pink-500 transition">
                      Register
                  </button>
              </form>
  
              <p className="text-center text-sm mt-4 text-pink-600">
                  Already have an account?{""}
                  <a href="/login" className="text-pink-500  hover:underline">Login</a>
              </p>
          </div>
      </div>
    );
  }