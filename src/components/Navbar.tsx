import { Link } from "react-router-dom";
import { useGlobalStore } from "../store/global";

const Navbar = () => {
  const isMock = useGlobalStore((state) => state.isMock);
  const setIsMock = useGlobalStore((state) => state.setIsMock);

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <div className="flex space-x-4">
        <Link to="/" className="hover:underline">
          Employee List
        </Link>
        <Link to="/employee/create" className="hover:underline">
          Add Employee
        </Link>
      </div>

      <button
        className={`px-3 py-1 rounded ${
          isMock ? "bg-yellow-400 text-black" : "bg-green-500 text-white"
        }`}
        onClick={() => setIsMock(!isMock)}
      >
        {isMock ? "Using Mock" : "Using API"}
      </button>
    </nav>
  );
};

export default Navbar;
