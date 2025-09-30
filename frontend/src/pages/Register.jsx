import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { ClipLoader } from "react-spinners";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  let {isRegister,register}=useAuth();
  const handleRegister = async(e) => {
    e.preventDefault();
     if (password !== confirmPassword) return;
    await register(name,email,password);
    setName('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6">Create Account</h1>

        <form onSubmit={handleRegister} className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="mb-1 font-semibold">Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              className="border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-1 focus:ring-blue-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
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
          <div className="flex flex-col">
            <label className="mb-1 font-semibold">Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm your password"
              className="border border-gray-300 rounded-md px-4 py-2 outline-none focus:ring-1 focus:ring-blue-500"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            disabled={isRegister}
            className="mt-4 bg-blue-500 cursor-pointer text-white py-2 rounded-md font-semibold hover:bg-blue-600 transition"
          >
            {isRegister?<ClipLoader/>:"Register"}
          </button>
        </form>
        <div className="mt-4 text-center text-gray-500">
          <Link to={"/login"}>
            Already have an account?{" "}
            <span className="text-blue-500 cursor-pointer">Login</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
