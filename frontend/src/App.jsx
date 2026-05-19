import React, { useEffect } from "react";
import TaskInput from "./components/taskInput.jsx";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import Header from "./components/Header/Header.jsx";
import { login, logout } from "./store/authSlice.js";
import { NavLink } from "react-router-dom";

const App = () => {
  const dispatch = useDispatch();
  const authStatus = useSelector((state) => state.auth.state);

  const fetchCurrentUser = async () => {
    try {
      const response = await axios.get(
        "http://localhost:7000/api/v1/users/getCurrentUser",
        {
          withCredentials: true,
        },
      );

      if (response.data.success) {
        dispatch(login(response.data.data));
      } else {
        dispatch(logout());
      }
    } catch (error) {
      console.error("Error fetching current user:", error);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {authStatus === true ? (
        <TaskInput />
      ) : (
        <div className="min-h-[80vh] flex items-center justify-center px-6">
          <div className="max-w-xl w-full bg-white border border-gray-200 rounded-3xl shadow-2xl p-12 text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-black/20">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-black text-white flex items-center justify-center text-3xl font-bold">
              D
            </div>

            <h1 className="text-5xl font-bold tracking-tight text-black mb-4">
              DevAuth
            </h1>

            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Access your workspace, manage your tasks, and continue your
              productivity journey with a clean and secure experience.
            </p>

            <div className="flex items-center justify-center gap-4">
              <NavLink
                to="/login"
                className="px-6 py-3 bg-black text-white rounded-2xl font-semibold hover:scale-[1.03] hover:bg-gray-900 active:scale-[0.98] transition-all duration-300"
              >
                Login
              </NavLink>

              <NavLink
                to="/register"
                className="px-6 py-3 border border-black text-black rounded-2xl font-semibold hover:bg-black hover:text-white hover:scale-[1.03] active:scale-[0.98] transition-all duration-300"
              >
                Register
              </NavLink>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;