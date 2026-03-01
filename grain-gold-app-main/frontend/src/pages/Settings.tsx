import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { LogOut, User, Moon, Sun, Languages } from "lucide-react";

export default function Settings() {
  const navigate = useNavigate();
  const user = auth.currentUser;

  const [darkMode, setDarkMode] = useState(false);

  const handleLogout = async () => {
  try {
    await signOut(auth);
    navigate("/auth");
  } catch (error) {
    console.error("Logout error:", error);
  }
};


  return (
    <div className="min-h-screen bg-cream p-6">
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 space-y-6">

        <h2 className="text-2xl font-bold text-green-800">Settings</h2>

        {/* User Info */}
        <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl">
          <User className="text-green-700" />
          <div>
            <p className="font-medium">{user?.email}</p>
            <p className="text-sm text-gray-500">Logged in user</p>
          </div>
        </div>

        {/* Dark Mode Toggle */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2">
            {darkMode ? <Moon /> : <Sun />}
            <span>Dark Mode</span>
          </div>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
        </div>

        {/* Language Option */}
        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2">
            <Languages />
            <span>Language</span>
          </div>
          <select className="border rounded px-2 py-1">
            <option>English</option>
            <option>Tamil</option>
          </select>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 hover:bg-red-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 transition"
        >
          <LogOut size={18} />
          Logout
        </button>

      </div>
    </div>
  );
}