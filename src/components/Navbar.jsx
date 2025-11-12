import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <nav className="w-full bg-white border-b shadow-sm">
      <div className="flex items-center justify-between h-16 px-6">
        {/* Logo + Judul */}
        <div
          className="flex items-center gap-3 cursor-pointer select-none"
          onClick={() => navigate("/admin")}
        >
          <h1 className="text-lg font-semibold text-[#1E1F21]">Job List</h1>
        </div>

        {/* Avatar (kanan atas) */}
        <button className="flex items-center justify-center w-9 h-9 rounded-full bg-gray-200 hover:bg-gray-300 transition">
          <img
            src="https://github.com/shadcn.png"
            alt="Admin Avatar"
            className="w-9 h-9 rounded-full object-cover"
          />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
