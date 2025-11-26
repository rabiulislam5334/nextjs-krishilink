"use client";

import React, { useState, useContext, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { AuthContext } from "@/Context/AuthProvider";
// import { AuthContext } from "@/Context/AuthProvider";

export default function LoginClient() {
  const [error, setError] = useState("");
  const [emailInput, setEmailInput] = useState("");
  const [viewPassword, setViewPassword] = useState(false);
  const [callbackUrl, setCallbackUrl] = useState("/");

  const { signIn, googleLogin } = useContext(AuthContext);
  const router = useRouter();
  const params = useSearchParams();

  // useSearchParams safely inside useEffect
  useEffect(() => {
    const from = params.get("from");
    if (from) setCallbackUrl(from);
  }, [params]);

  const handleSignIn = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    signIn(email, password)
      .then((res) => {
        const userData = {
          email,
          name: res.user.displayName || "User",
          image: res.user.photoURL || "",
        };

        fetch(
          "https://krishi-link-app-server-i8y3zfe9y-rabuil-islams-projects.vercel.app/users",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData),
          }
        );

        toast.success("Login successful!");
        setError("");
        router.push(callbackUrl);
      })
      .catch((err) => setError(err.code));
  };

  const handleGoogleLogin = () => {
    googleLogin()
      .then((result) => {
        const newUser = {
          name: result.user.displayName,
          email: result.user.email,
          image: result.user.photoURL,
        };

        fetch(
          "https://krishi-link-app-server-i8y3zfe9y-rabuil-islams-projects.vercel.app/users",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newUser),
          }
        );

        toast.success("Google login successful!");
        router.push(callbackUrl);
      })
      .catch((err) => setError(err.message));
  };

  const togglePassword = () => setViewPassword(!viewPassword);

  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card bg-base-100 w-full max-w-sm py-6">
        <h1 className="text-center font-semibold text-xl mb-4">
          Login to your account
        </h1>

        <form onSubmit={handleSignIn} className="card-body">
          <fieldset className="fieldset">
            {/* Email */}
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input"
              placeholder="Email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              required
            />

            {/* Password */}
            <label className="label">Password</label>
            <div className="relative">
              <input
                type={viewPassword ? "text" : "password"}
                name="password"
                className="input input-bordered w-full pr-12"
                placeholder="Password"
              />
              <button
                type="button"
                onClick={togglePassword}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {viewPassword ? (
                  <FaRegEye size={20} />
                ) : (
                  <FaRegEyeSlash size={20} />
                )}
              </button>
            </div>

            {/* Error */}
            {error && <p className="text-red-500 text-sm mt-2">{error}</p>}

            <button type="submit" className="btn btn-neutral mt-4 w-full">
              Login
            </button>

            <div>
              <h1 className="text-xl font-bold text-center text-orange-500">
                Or
              </h1>
            </div>

            {/* Google Login */}
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="btn bg-orange-200 text-black hover:bg-orange-400 mt-2 w-full"
            >
              <FcGoogle size={20} /> Continue with Google
            </button>

            <p className="my-3 text-center text-sm">
              Don’t Have An Account?
              <Link
                href="/auth/register"
                className="text-blue-500 font-semibold ml-1"
              >
                Register
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </div>
  );
}
