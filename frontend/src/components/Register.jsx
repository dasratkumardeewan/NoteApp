import { useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { logout } from "../store/authSlice.js";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const registerUser = async () => {
    try {
      const response = await axios.post(
        "http://localhost:7000/api/v1/users/register",
        { name, email, username, password },
      );

      if (response.data.success === true) {
        navigate("/login", { replace: true });
      } else {
        dispatch(logout());
      }
    } catch (error) {
      dispatch(logout());
      console.log(error);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    registerUser();
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6 overflow-hidden">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-3xl shadow-2xl p-10 transition-all duration-500 hover:shadow-black/20 hover:-translate-y-1">
        <h2 className="text-4xl font-bold text-black text-center tracking-tight mb-2">
          Create Account
        </h2>

        <p className="text-gray-500 text-center mb-8 text-sm">
          Join DevAuth and start your journey
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>

            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Enter your full name"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl text-black placeholder:text-gray-400 focus:outline-none focus:border-black focus:ring-4 focus:ring-gray-200 transition-all duration-300"
            />
          </div>

          <div>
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

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Username
            </label>

            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Choose a username"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl text-black placeholder:text-gray-400 focus:outline-none focus:border-black focus:ring-4 focus:ring-gray-200 transition-all duration-300"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="Create a password"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded-2xl text-black placeholder:text-gray-400 focus:outline-none focus:border-black focus:ring-4 focus:ring-gray-200 transition-all duration-300"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white py-3 rounded-2xl font-semibold tracking-wide hover:scale-[1.02] hover:bg-gray-900 active:scale-[0.99] transition-all duration-300"
          >
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
}