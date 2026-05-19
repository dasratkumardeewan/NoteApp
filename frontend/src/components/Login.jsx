import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { login, logout } from "../store/authSlice.js";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginUser = async () => {
    try {
      const response = await axios.post(
        "http://localhost:7000/api/v1/users/login",
        {
          email,
          password,
        },
        { withCredentials: true },
      );

      if (response.data.success === true) {
        dispatch(login(response.data.data));
        navigate("/", { replace: true });
      } else {
        dispatch(logout());
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();

    if (email.trim() === "") {
      alert("Email is required");
      return;
    } else if (password.trim() === "") {
      alert("Password is required");
      return;
    }

    loginUser();

    setEmail("");
    setPassword("");
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 overflow-hidden">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-3xl shadow-2xl p-10 transition-all duration-500 hover:shadow-black/20 hover:-translate-y-1 animate-fadeIn">
        <h2 className="text-4xl font-bold text-black text-center tracking-tight mb-2">
          Welcome Back
        </h2>

        <p className="text-gray-500 text-center mb-8 text-sm">
          Sign in to continue to DevAuth
        </p>

        <form className="space-y-5" onSubmit={handleLogin}>
          <div className="transition-all duration-300">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl text-black placeholder:text-gray-400 focus:outline-none focus:border-black focus:ring-4 focus:ring-gray-200 transition-all duration-300"
            />
          </div>

          <div className="transition-all duration-300">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl text-black placeholder:text-gray-400 focus:outline-none focus:border-black focus:ring-4 focus:ring-gray-200 transition-all duration-300"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-2xl font-semibold tracking-wide hover:scale-[1.02] hover:bg-gray-900 active:scale-[0.99] transition-all duration-300"
          >
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}