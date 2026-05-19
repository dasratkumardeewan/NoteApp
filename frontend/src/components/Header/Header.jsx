import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import LogoutButton from "./LogoutBtn.jsx";

export default function Header() {
  const authStatus = useSelector((state) => state.auth.state);

  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus,
    },
    {
      name: "Register",
      slug: "/register",
      active: !authStatus,
    },
  ];

  return (
    <header className="w-full bg-black text-white border-b border-gray-800 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
       
        <h1 className="text-3xl font-extrabold tracking-wide font-serif">
          DevAuth
        </h1>

      
        <div className="flex items-center gap-6">
          <nav className="flex items-center gap-6">
            {navItems.map(
              (item) =>
                item.active && (
                  <NavLink
                    key={item.name}
                    to={item.slug}
                    className={({ isActive }) =>
                      `text-sm md:text-base font-medium transition duration-200 ${
                        isActive
                          ? "text-gray-300 underline underline-offset-4"
                          : "hover:text-gray-400"
                      }`
                    }
                  >
                    {item.name}
                  </NavLink>
                ),
            )}
          </nav>

         
          {authStatus && <LogoutButton />}
        </div>
      </div>
    </header>
  );
}
