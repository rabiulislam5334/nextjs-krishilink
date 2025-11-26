"use client";

import React, { useContext, useState, useEffect } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "@/Context/AuthProvider"; // path ঠিক করুন

const ForgotPassword = () => {
  const { resetPassword } = useContext(AuthContext);
  const [email, setEmail] = useState("");

  // Client-side query params
  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const prefilledEmail = params.get("email");
      if (prefilledEmail) setEmail(prefilledEmail);
    }
  }, []);

  const handleReset = async (e) => {
    e.preventDefault();
    try {
      await resetPassword(email);
      Swal.fire({
        title: "Check your Gmail!",
        text: "A password reset link has been sent to your email.",
        icon: "success",
        showCancelButton: true,
        confirmButtonText: "Open Gmail",
        cancelButtonText: "Later",
        confirmButtonColor: "#3085d6",
      }).then((result) => {
        if (result.isConfirmed) {
          window.location.href = "https://mail.google.com/";
        }
      });
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="card w-full max-w-sm shadow-2xl p-6 bg-base-100">
        <h1 className="text-center text-xl font-semibold mb-4">
          Reset Your Password
        </h1>
        <form onSubmit={handleReset} className="card-body">
          <label className="label">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="input input-bordered"
            placeholder="Enter your email"
            required
          />
          <button type="submit" className="btn btn-neutral mt-4 w-full">
            Reset Password
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
