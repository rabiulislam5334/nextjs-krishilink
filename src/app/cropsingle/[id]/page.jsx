"use client";

import { useState, useEffect, useContext } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Swal from "sweetalert2";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { AuthContext } from "@/Context/AuthProvider";
import Loader from "@/components/Loader";

const CropsDetails = () => {
  const params = useParams();
  const cropId = params.id;
  const { user } = useContext(AuthContext);
  const router = useRouter();

  const [crop, setCrop] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("description");

  // Initialize AOS on client-side only
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  // Fetch crop data
  useEffect(() => {
    const fetchCrop = async () => {
      try {
        const res = await fetch(
          `https://krishi-link-app-server-i8y3zfe9y-rabuil-islams-projects.vercel.app/crops/${cropId}`
        );
        const data = await res.json();
        setCrop(data);
      } catch (err) {
        Swal.fire("Error!", "Failed to load crop details.", "error");
      } finally {
        setLoading(false);
      }
    };
    fetchCrop();
  }, [cropId]);

  if (loading) return <Loader />;
  if (!crop) return <p className="text-center py-10">Crop not found.</p>;

  const isOwner = user?.email === crop.owner?.ownerEmail;
  const alreadyInterested = crop.interests?.some(
    (i) => i.userEmail === user?.email
  );

  // Handle interest submission
  const handleInterest = async () => {
    const quantityNum = parseInt(quantity);
    if (quantityNum < 1 || quantityNum > crop.quantity) {
      Swal.fire(
        "Invalid!",
        `Quantity must be between 1 and ${crop.quantity}`,
        "warning"
      );
      return;
    }
    if (alreadyInterested) {
      Swal.fire("Oops!", "You’ve already sent an interest.", "info");
      return;
    }

    const totalPrice = quantityNum * crop.pricePerUnit;

    const result = await Swal.fire({
      title: "Confirm Interest",
      html: `You are about to send an interest for <strong>${quantityNum} ${
        crop.unit
      }</strong> of <strong>${
        crop.name
      }</strong>.<br>Total Price: <strong>$${totalPrice.toFixed(2)}</strong>`,
      icon: "question",
      showCancelButton: true,
      confirmButtonText: "Yes, submit",
    });

    if (!result.isConfirmed) return;

    const interest = {
      cropId: crop._id,
      userEmail: user.email,
      userName: user.displayName,
      quantity: quantityNum,
      message,
      status: "pending",
      totalPrice,
    };

    try {
      const res = await fetch(
        `https://krishi-link-app-server-i8y3zfe9y-rabuil-islams-projects.vercel.app/crops/${crop._id}/interests`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(interest),
        }
      );

      if (!res.ok) throw new Error("Failed to send interest");

      const data = await res.json();
      Swal.fire("Success!", "Interest sent successfully!", "success");

      setCrop((prev) => ({
        ...prev,
        interests: [...prev.interests, { ...interest, _id: data.insertedId }],
      }));
      setQuantity(1);
      setMessage("");

      router.push("/interests");
    } catch (err) {
      Swal.fire("Error!", err.message, "error");
    }
  };

  // Handle interest status (for owner)
  const handleInterestStatus = async (interestId, status) => {
    try {
      const res = await fetch(
        `https://krishi-link-app-server-i8y3zfe9y-rabuil-islams-projects.vercel.app/crops/${crop._id}/interests/${interestId}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status }),
        }
      );
      if (!res.ok) throw new Error("Failed to update status");

      const updatedInterests = crop.interests.map((i) =>
        i._id === interestId ? { ...i, status } : i
      );

      setCrop((prev) => ({ ...prev, interests: updatedInterests }));
      Swal.fire("Updated!", `Interest ${status} successfully.`, "success");
    } catch (err) {
      Swal.fire("Error!", err.message, "error");
    }
  };

  return (
    <div className="w-10/12 my-10 mx-auto text-center py-10">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center justify-center mx-auto max-w-6xl">
        <div className="relative group mx-auto" data-aos="zoom-in">
          {crop.quantity <= 0 && (
            <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded z-10">
              Sold
            </span>
          )}
          <Image
            src={crop.image || "/placeholder.jpg"}
            alt={crop.name}
            width={400}
            height={350}
            className="w-full max-w-sm h-[350px] object-cover rounded-xl shadow-lg transform group-hover:scale-105 transition duration-700 ease-out mx-auto"
          />
        </div>

        <div data-aos="fade-left" className="mx-auto text-center">
          <h1 className="text-3xl font-semibold text-gray-800 mb-2">
            {crop.name}
          </h1>
          <p className="text-2xl font-bold text-green-700 mb-4">
            ${crop.pricePerUnit} per {crop.unit}
          </p>

          {!isOwner && user && (
            <div data-aos="fade-up" className="mb-5">
              <div className="flex border border-gray-300 rounded overflow-hidden justify-center mx-auto">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200"
                >
                  -
                </button>
                <input
                  type="number"
                  className="w-14 text-center border-x focus:outline-none"
                  value={quantity}
                  onChange={(e) => {
                    const val = parseInt(e.target.value) || 1;
                    setQuantity(Math.max(1, Math.min(crop.quantity, val)));
                  }}
                  min="1"
                  max={crop.quantity}
                />
                <button
                  onClick={() =>
                    setQuantity((q) => Math.min(crop.quantity, q + 1))
                  }
                  className="px-3 py-2 bg-gray-100 hover:bg-gray-200"
                >
                  +
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Total Price:{" "}
                <strong>${(quantity * crop.pricePerUnit).toFixed(2)}</strong>
              </p>
              <button
                onClick={handleInterest}
                className={`btn ${
                  quantity < 1 || alreadyInterested || crop.quantity <= 0
                    ? "btn-disabled"
                    : "bg-green-700 hover:bg-green-800 text-white"
                }`}
                disabled={
                  quantity < 1 || alreadyInterested || crop.quantity <= 0
                }
              >
                {alreadyInterested
                  ? "Interest Sent"
                  : crop.quantity <= 0
                  ? "Out of Stock"
                  : "Submit Interest"}
              </button>
              <input
                type="text"
                className="input input-bordered w-full mt-3"
                placeholder="Message (optional)"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
              <p className="text-sm text-gray-500 mt-1">
                Available: {crop.quantity} {crop.unit}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CropsDetails;
