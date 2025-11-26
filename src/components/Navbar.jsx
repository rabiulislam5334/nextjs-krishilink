"use client";

import React, { useContext, useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import toast from "react-hot-toast";
import { AuthContext } from "@/Context/AuthProvider";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [theme, setTheme] = useState("light");
  const [openMenu, setOpenMenu] = useState(false);
  const menuRef = useRef(null);

  // Logout handler
  const handleLogOut = async () => {
    try {
      await logOut();
      toast.success("Sign-out successful!", {
        style: {
          border: "1px solid #f97316",
          padding: "12px 16px",
          color: "#333",
          fontWeight: "500",
        },
        iconTheme: {
          primary: "#f97316",
          secondary: "#FFFAEE",
        },
      });
    } catch (err) {
      console.log(err);
    }
  };

  // Theme toggle
  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Nav Links
  const navLinks = (
    <>
      <li>
        <Link
          href="/"
          className={({ isActive }) =>
                isActive
                  ? "text-green-700 border-b-2 border-green-500 font-semibold"
                  : "hover:text-green-500 hover:border-b-2 hover:border-green-500"
              }
        >
          Home
        </Link>
      </li>
      <li>
        <Link href="/crops/crops" className={({ isActive }) =>
                isActive
                  ? "text-green-700 border-b-2 border-green-500 font-semibold"
                  : "hover:text-green-500 hover:border-b-2 hover:border-green-500"
              }>
          All Crops
        </Link>
      </li>

      {!user ? (
        <>
          <li>
            <Link
              href="/auth/login"
              className={({ isActive }) =>
                isActive
                  ? "text-green-700 border-b-2 border-green-500 font-semibold"
                  : "hover:text-green-500 hover:border-b-2 hover:border-green-500"
              }
            >
              Login
            </Link>
          </li>
          <li>
            <Link
              href="/auth/register"
             className={({ isActive }) =>
                isActive
                  ? "text-green-700 border-b-2 border-green-500 font-semibold"
                  : "hover:text-green-500 hover:border-b-2 hover:border-green-500"
              }
            >
              Register
            </Link>
          </li>
        </>
      ) : (
        <>
          <li>
            <Link
              href="/profile"
             className={({ isActive }) =>
                isActive
                  ? "text-green-700 border-b-2 border-green-500 font-semibold"
                  : "hover:text-green-500 hover:border-b-2 hover:border-green-500"
              }
            >
              My Profile
            </Link>
          </li>
          <li>
            <Link
              href="/add-crops"
              className={({ isActive }) =>
                isActive
                  ? "text-green-700 border-b-2 border-green-500 font-semibold"
                  : "hover:text-green-500 hover:border-b-2 hover:border-green-500"
              }
            >
              Add Crops
            </Link>
          </li>
          <li>
            <Link href="/my_posts" className={({ isActive }) =>
                isActive
                  ? "text-green-700 border-b-2 border-green-500 font-semibold"
                  : "hover:text-green-500 hover:border-b-2 hover:border-green-500"
              }>
              My Posts
            </Link>
          </li>
          <li>
            <Link
              href="/interests"
             className={({ isActive }) =>
                isActive
                  ? "text-green-700 border-b-2 border-green-500 font-semibold"
                  : "hover:text-green-500 hover:border-b-2 hover:border-green-500"
              }
            >
              My Interests
            </Link>
          </li>
        </>
      )}
    </>
  );

  return (
    <div className="bg-base-100 shadow-sm">
      <div className="w-11/12 mx-auto">
        <div className="navbar">
          {/* Left */}
          <div className="navbar-start">
            <div className="dropdown lg:hidden">
              <button className="btn btn-ghost">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16m-8 6h8"
                  />
                </svg>
              </button>

              <ul className="menu menu-sm dropdown-content bg-base-100 shadow rounded-box mt-3 w-52 p-2 absolute z-[1000]">
                {navLinks}
              </ul>
            </div>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/logo.jpg" // public folder
                alt="Logo"
                width={80}
                height={80}
                className="rounded"
              />
              <h1 className="text-2xl text-green-700 font-bold">Krishi Link</h1>
            </Link>
          </div>

          {/* Center */}
          <div className="navbar-center hidden lg:flex">
            <ul className="menu menu-horizontal gap-4 text-lg">{navLinks}</ul>
          </div>

          {/* Right */}
          <div className="navbar-end" ref={menuRef}>
            {user && (
              <div className="relative">
                <Image
                  src={user?.photoURL || "/default-profile.png"}
                  width={48}
                  height={48}
                  className="rounded-full border-2 border-green-500 cursor-pointer object-cover"
                  alt="Profile"
                  onClick={() => setOpenMenu(!openMenu)}
                />

                {openMenu && (
                  <div className="absolute right-0 mt-3 w-64 bg-base-100 shadow-xl rounded-xl p-4 z-50 border animate-fade-in">
                    <div className="text-center">
                      <Image
                        src={user?.photoURL || "/default-profile.png"}
                        width={70}
                        height={70}
                        className="rounded-full border-2 border-orange-500 mx-auto"
                        alt="Avatar"
                      />
                      <h3 className="font-semibold text-lg mt-2">
                        {user?.displayName}
                      </h3>
                      <p className="text-sm text-gray-500">{user?.email}</p>
                    </div>

                    <div className="divider"></div>

                    <Link
                      href="/my_profile"
                      className="btn btn-sm w-full bg-green-700 hover:bg-green-500 text-white"
                    >
                      View Profile
                    </Link>

                    <button
                      onClick={toggleTheme}
                      className="btn btn-sm w-full border mt-2"
                    >
                      Toggle {theme === "light" ? "Dark" : "Light"} Mode
                    </button>

                    <button
                      onClick={handleLogOut}
                      className="btn btn-sm w-full bg-red-500 hover:bg-red-600 text-white mt-2"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
