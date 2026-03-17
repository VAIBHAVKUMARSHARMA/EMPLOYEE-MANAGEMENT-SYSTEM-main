import React, { useState } from "react";
import { useAuth } from "../../context/AuthProvider";
import { LogOut } from "lucide-react";

const Header = () => {
  const { userData, logout } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    setLoading(true);
    await logout();
    setLoading(false);
  };

  return (
    <div className="flex justify-between items-center w-full bg-dark-800/50 backdrop-blur-md p-5 rounded-xl border border-dark-700 mb-6">
      <div>
        <h1 className="text-xl text-gray-400 font-medium">Hello,</h1>
        <span className="text-3xl font-bold bg-gradient-to-r from-primary-400 to-primary-600 bg-clip-text text-transparent">
          {userData?.first_name || "User"} 👋
        </span>
      </div>
      <button
        onClick={handleLogout}
        disabled={loading}
        className="flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-500 px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 border border-red-500/20 hover:border-red-500/40"
      >
        <LogOut className="w-4 h-4" />
        {loading ? "Logging out..." : "Log Out"}
      </button>
    </div>
  );
};

export default Header;