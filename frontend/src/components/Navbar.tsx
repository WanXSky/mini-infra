"use client";

import { useState } from "react";
import { Menu, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function MobileNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  return (
    <nav className="fixed left-0 right-0 top-0 bg-white/90 backdrop-blur-md border-b shadow-sm z-50">
      <div className="flex items-center justify-between px-4 py-2 relative">
        {/* Profile Icon */}
        <button className="p-2 rounded-full hover:bg-gray-100 active:scale-95 transition">
          <User className="w-6 h-6 text-gray-800" />
        </button>

        {/* Search Box */}
        <div className="flex-1 mx-3">
          <input
            type="text"
            placeholder="Cari catatan"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full py-2 px-4 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
          />
        </div>

        {/* Hamburger Menu */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="p-2 rounded-full hover:bg-gray-100 active:scale-95 transition"
        >
          <Menu className="w-6 h-6 text-gray-800" />
        </button>
      </div>

      {/* Menu Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute right-4 mt-2 bg-white shadow-lg rounded-lg w-40 border"
          >
            <ul className="flex flex-col text-sm text-gray-700">
              <li className="px-4 py-2 hover:bg-gray-50 cursor-pointer">
                Home
              </li>
              <li className="px-4 py-2 hover:bg-gray-50 cursor-pointer">
                Notes
              </li>
              <li className="px-4 py-2 hover:bg-gray-50 cursor-pointer">
                Profile
              </li>
              <li className="px-4 py-2 hover:bg-gray-50 cursor-pointer">
                Logout
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
