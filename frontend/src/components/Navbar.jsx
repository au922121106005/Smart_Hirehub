import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="flex gap-6 text-sm font-medium text-gray-300 p-4 bg-[#111827]">

      <NavLink to="/jobs" className="hover:text-white">
        Jobs
      </NavLink>

      <NavLink to="/match" className="hover:text-white">
        Match Resume
      </NavLink>

      <NavLink to="/applications" className="hover:text-white">
        My Applications
      </NavLink>

    </nav>
  );
}

export default Navbar;