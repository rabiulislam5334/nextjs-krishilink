"use client";

import React, { useContext, useState } from "react";
import Image from "next/image";
import toast from "react-hot-toast";
import { AuthContext } from "@/Context/AuthProvider";

const MyProfile = () => {
  const { user, updateUser, setUser } = useContext(AuthContext);

  const [editMode, setEditMode] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photo, setPhoto] = useState(user?.photoURL || "");

  const handleUpdate = (e) => {
    e.preventDefault();

    updateUser({ displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
        toast.success("Profile Updated Successfully!");
        setEditMode(false);
      })
      .catch(() => {
        toast.error("Update Failed! Try again.");
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-base-200 px-4">
      <div className="card bg-base-300 shadow-xl w-full max-w-md p-6">
        <h1 className="text-center text-2xl font-bold mb-4">My Profile</h1>

        {!editMode && (
          <div className="flex flex-col items-center text-center space-y-3">
            <Image
              src={
                user?.photoURL ||
                "https://cdn-icons-png.flaticon.com/512/149/149071.png"
              }
              alt="User Profile"
              width={100}
              height={100}
              className="rounded-full object-cover"
            />

            <h2 className="text-xl font-semibold">
              Name: {user?.displayName || "No Name"}
            </h2>

            <p className="text-gray-500 text-lg">
              <span className="font-semibold">Email:</span> {user?.email}
            </p>

            <button
              className="btn btn-neutral mt-3"
              onClick={() => setEditMode(true)}
            >
              Update Profile
            </button>
          </div>
        )}

        {editMode && (
          <form onSubmit={handleUpdate} className="space-y-4">
            <div>
              <label className="label">Name</label>
              <input
                type="text"
                value={name}
                className="input w-full"
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="label">Photo URL</label>
              <input
                type="text"
                value={photo}
                className="input w-full"
                onChange={(e) => setPhoto(e.target.value)}
              />
            </div>

            <div className="flex justify-between">
              <button type="submit" className="btn bg-orange-500 text-white">
                Save Changes
              </button>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => setEditMode(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
