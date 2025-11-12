import { useState } from "react";
import { Search } from "lucide-react";

const SearchBar = () => {
  const [value, setValue] = useState("");

  return (
    <div
      role="group"
      className="flex items-center w-full max-w-lg rounded-lg border border-gray-200 bg-white shadow-sm"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search by job details"
        className="flex-1 h-10 px-3 text-sm text-gray-700 placeholder-gray-400 bg-transparent border-0 focus:outline-none focus:ring-0"
      />

      <div
        className="flex items-center justify-center h-10 w-10 text-gray-500 cursor-pointer hover:text-[#FBC037] transition"
        onClick={() => console.log(`Searching for: ${value}`)}
      >
        <Search size={18} strokeWidth={2} />
      </div>
    </div>
  );
};

export default SearchBar;
