import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const navigate = useNavigate();

  const handleNavigation = () => {
    navigate("/tasks");
  };

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:7000/api/v1/admin/getAllUsers",
        { withCredentials: true },
      );

      // Setting fetched users into state
      setUsers(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (userId) => {
    try {
      await axios.delete(
        `http://localhost:7000/api/v1/admin/deleteUser/${userId}`,
      );
      // Refresh the user list after deletion
      fetchUsers();
    } catch (error) {
      console.log(error);
    }
  };

  const handleRegister = () => {
    navigate("/register");
  };

  const handleLogin = () => {
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="bg-white shadow-md px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">Admin Panel</h1>

          <div className="flex gap-4">
            <button
              onClick={handleRegister}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl transition"
            >
              Register
            </button>
            <button
              onClick={handleLogin}
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-xl transition"
            >
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="p-6">
        <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold text-gray-800">All Users</h1>

            <input
              type="text"
              placeholder="Search user..."
              className="border border-gray-300 px-4 py-2 rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Users */}
          <div className="space-y-4">
            {users.map((user) => (
              <div
                key={user._id}
                className="bg-gray-50 border border-gray-200 rounded-2xl p-5 hover:shadow-md transition"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">Name</p>

                    <h2 className="text-lg font-semibold text-gray-800">
                      {user.name}
                    </h2>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Username</p>

                    <h2 className="text-lg font-semibold text-gray-800">
                      {user.username}
                    </h2>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Email</p>

                    <h2 className="text-lg font-semibold text-gray-800 break-all">
                      {user.email}
                    </h2>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">User ID</p>

                    <h2 className="text-sm font-medium text-gray-700 break-all">
                      {user._id}
                    </h2>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Created At</p>

                    <h2 className="text-sm font-medium text-gray-700">
                      {user.createdAt}
                    </h2>
                  </div>

                  <div>
                    <p className="text-sm text-gray-500">Updated At</p>

                    <h2 className="text-sm font-medium text-gray-700">
                      {user.updatedAt}
                    </h2>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3 mt-5">
                  <button
                    onClick={() => handleDelete(user._id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminUsers;
