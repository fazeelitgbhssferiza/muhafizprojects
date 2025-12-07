"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertTriangle, LogIn, LogOut, Menu, X } from "lucide-react";
import EmergencyPopup from "./EmergencyPopup";

export default function Navbar() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [openPopup, setOpenPopup] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsLoggedIn(!!localStorage.getItem("authToken"));

    // Listen for login/logout changes in the same tab or other tabs
    const handleAuthChange = () => {
      setIsLoggedIn(!!localStorage.getItem("authToken"));
    };

    window.addEventListener("storage", handleAuthChange);       // other tabs
    window.addEventListener("auth-changed", handleAuthChange);  // same tab

    return () => {
      window.removeEventListener("storage", handleAuthChange);
      window.removeEventListener("auth-changed", handleAuthChange);
    };
  }, []);

  if (!mounted) return null;

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("loginAs");

    // Notify other components
    window.dispatchEvent(new Event("auth-changed"));

    setIsLoggedIn(false);
  };

  return (
    <>
      <header className="w-full sticky top-0 z-50 bg-blue-500 shadow-md">
        <div className="text-white text-xs sm:text-sm py-2 px-4 flex flex-col sm:flex-row justify-between items-center gap-2">

          <div className="text-center sm:text-left w-full sm:w-auto">
            📞 Helpline: 1121 | 📧 pm.swdfata@gmail.com
          </div>

          {/* Mobile menu button */}
          <button
            className="sm:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Menu Items */}
          <div className={`flex flex-col sm:flex-row gap-2 w-full sm:w-auto mt-2 sm:mt-0 ${mobileMenuOpen ? "flex" : "hidden sm:flex"}`}>
            <Link
              href="/Track-Complaint"
              className="hover:underline px-3 py-1 text-white text-center w-full sm:w-auto"
              onClick={() => setMobileMenuOpen(false)}
            >
              Track Your Complaint
            </Link>

            {/* Emergency Button */}
            <button
              onClick={() => {
                const token = typeof window !== "undefined" ? localStorage.getItem("authToken") : null;
                if (!token) {
                  router.push("/auth/login");
                  return;
                }
                setOpenPopup(true);
                setMobileMenuOpen(false);
              }}
              className="flex items-center justify-center gap-1 font-bold bg-red-700 text-white px-3 py-1 rounded hover:bg-red-800 transition w-full sm:w-auto"
            >
              <AlertTriangle className="w-4 h-4" />
              EMERGENCY
            </button>

            {!isLoggedIn ? (
              <Link
                href="/auth/login"
                className="flex items-center justify-center gap-1 font-bold bg-white text-blue-700 px-3 py-1 rounded hover:bg-gray-100 transition w-full sm:w-auto"
                onClick={() => setMobileMenuOpen(false)}
              >
                <LogIn className="w-4 h-4" />
                Login
              </Link>
            ) : (
              <button
                onClick={() => {
                  handleLogout();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-1 font-bold bg-red-700 text-white px-3 py-1 rounded hover:bg-red-800 transition w-full sm:w-auto"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            )}
          </div>
        </div>
      </header>

      <EmergencyPopup open={openPopup} onClose={() => setOpenPopup(false)} />
    </>
  );
}
