"use client";

import React, { useContext, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { AuthContext } from "@/Context/AuthProvider";

const Registration = () => {
  const { createUser, setUser, updateUser, googleLogin } =
    useContext(AuthContext);

  const [error, setError] = useState("");
  const [nameError, setNameError] = useState("");
  const [passError, setPassError] = useState("");
  const [viewpassword, setPassword] = useState(false);

  const router = useRouter();

  const handleReg = async (e) => {
    e.preventDefault();
    setError("");
    setPassError("");
    setNameError("");

    const form = e.target;
    const name = form.name.value.trim();
    const photo = form.photo.value.trim(); // optional
    const email = form.email.value.trim();
    const password = form.password.value;

    // Name validation
    if (name.length < 5) {
      setNameError("Name should be more than 5 characters");
      return;
    }

    // Password validation
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
    if (!passRegex.test(password)) {
      setPassError(
        "Password must have 1 uppercase, 1 lowercase letter, and be at least 6 characters long"
      );
      return;
    }

    try {
      // Create Firebase user
      const res = await createUser(email, password);
      const user = res.user;

      // Update Firebase profile
      await updateUser({
        displayName: name,
        photoURL: photo || "/default-profile.png", // fallback
      });

      // Prepare user for MongoDB
      const newUser = {
        name,
        email,
        image: photo || "/default-profile.png", // fallback
      };

      // Save to MongoDB
      const response = await fetch(
        "https://krishi-link-app-server-i8y3zfe9y-rabuil-islams-projects.vercel.app/users",
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(newUser),
        }
      );
      const data = await response.json();

      console.log("MongoDB User ID:", data.userId || data.insertedId);

      setUser({
        ...user,
        displayName: name,
        photoURL: photo || "/default-profile.png",
      });

      toast.success("Registration successful!");
      router.push("/");
    } catch (err) {
      console.log(err);
      setError(err.message || err.code);
    }
  };

  // Google Login
  const handleGoogleLogin = async () => {
    try {
      const result = await googleLogin();
      const user = result.user;

      const newUser = {
        name: user.displayName,
        email: user.email,
        image: user.photoURL || "/default-profile.png",
      };

      // Save to MongoDB
      await fetch(
        "https://krishi-link-app-server-i8y3zfe9y-rabuil-islams-projects.vercel.app/users",
        {
          method: "POST",
          headers: { "content-type": "application/json" },
          body: JSON.stringify(newUser),
        }
      );

      setUser(user);
      toast.success("Login successful!");
      router.push("/");
    } catch (err) {
      console.log(err);
      setError(err.message || err.code);
    }
  };

  const showPassword = () => setPassword(!viewpassword);

  return (
    <div className="flex justify-center items-center min-h-screen bg-base-200">
      <div className="card bg-base-100 w-full max-w-sm py-6 shadow-md">
        <h1 className="text-center font-semibold text-xl mb-4">
          Register Your Account
        </h1>
        <div className="card-body">
          <form onSubmit={handleReg}>
            {/* Name */}
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input input-bordered w-full"
              placeholder="Enter your name"
              required
            />
            {nameError && <p className="text-red-500 text-sm">{nameError}</p>}

            {/* Photo URL */}
            <label className="label mt-2">Photo URL</label>
            <input
              type="text"
              name="photo"
              className="input input-bordered w-full"
              placeholder="Photo URL (optional)"
            />

            {/* Email */}
            <label className="label mt-2">Email</label>
            <input
              type="email"
              name="email"
              className="input input-bordered w-full"
              placeholder="Email"
              required
            />

            {/* Password */}
            <label className="label mt-2">Password</label>
            <div className="relative">
              <input
                type={viewpassword ? "text" : "password"}
                className="input input-bordered w-full pr-12"
                name="password"
                placeholder="Password"
                required
              />
              <button
                type="button"
                onClick={showPassword}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                {viewpassword ? (
                  <FaRegEye size={20} />
                ) : (
                  <FaRegEyeSlash size={20} />
                )}
              </button>
            </div>
            {passError && <p className="text-red-500 text-sm">{passError}</p>}

            {/* Terms */}
            <div className="flex items-center gap-2 mt-2">
              <input type="checkbox" required className="checkbox" />
              <span className="text-sm">Accept Terms & Conditions</span>
            </div>

            {error && <p className="text-red-500 mt-2">{error}</p>}

            <button type="submit" className="btn btn-neutral mt-4 w-full">
              Register
            </button>

            <div>
              <h1 className="text-xl font-bold text-center text-orange-500 mt-3">
                Or
              </h1>
            </div>

            {/* Google Login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="btn bg-orange-200 text-black hover:bg-orange-400 mt-2 w-full flex items-center justify-center gap-2"
            >
              <FcGoogle size={20} /> Continue with Google
            </button>

            <p className="my-3 text-center text-sm">
              Already Have An Account?{" "}
              <Link href="/auth/login" className="text-blue-500 font-semibold">
                Login
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Registration;
