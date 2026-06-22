import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <nav className="bg-slate-600 text-white px-6 py-4 flex justify-between">
      <h1 className="font-bold text-xl">RBAC System</h1>

      <div className="space-x-4">
        <Link to="/dashboard">Dashboard</Link>

        {role === "admin" && (
          <>
            <Link to="/admin">Admin</Link>
            <Link to="/users">Users</Link>
          </>
        )}

        <button
          onClick={logout}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;