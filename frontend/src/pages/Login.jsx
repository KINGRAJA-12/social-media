import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { ClipLoader } from "react-spinners";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  let {isLogin,login}=useAuth();
  let navigate=useNavigate();
  const handleLogin = async(e) => {
    e.preventDefault();
    console.log("Logging in with:", { email, password });
    await login(email,password,navigate);
    setEmail('')
    setPassword('')

  };

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">SKR Social Media</h1>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="mb-1 font-semibold">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-1 focus:ring-blue-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="flex flex-col">
            <label className="mb-1 font-semibold">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-1 focus:ring-blue-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLogin}
            className="mt-4 bg-blue-500 text-white py-2 cursor-pointer rounded-md font-semibold hover:bg-blue-600 transition"
          >
           {isLogin?<ClipLoader/>:"Login"}
          </button>
        </form>
        <div className="mt-4 text-center text-gray-500">
          <Link to={"/register"}>
            Don't have an account?{" "}
            <span className="text-blue-500 cursor-pointer">Sign Up</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
