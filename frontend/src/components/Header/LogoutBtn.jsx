import axios from "axios";
import { logout } from "../../store/authSlice.js";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      const response = await axios.post(
        "http://localhost:7000/api/v1/users/logout",
        {},
        {
          withCredentials: true,
        },
      );

      if (response.data.success) {
        dispatch(logout());
        navigate("/login");
      } else {
        dispatch(logout());
        navigate("/login");
      }
    } catch (error) {
      console.log(error);
      dispatch(logout());
      navigate("/login");
    }
  };

  return (
    <button
      onClick={handleLogout}
      className="bg-white text-black px-5 py-2 rounded-xl font-semibold 
      hover:bg-gray-200 transition duration-200 border border-gray-300"
    >
      Logout
    </button>
  );
}
