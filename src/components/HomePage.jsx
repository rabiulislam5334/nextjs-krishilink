"use client";
import React, { useEffect, useState } from "react";
import Herosection from "./Homelayout/Herosection";
import Choose from "./Homelayout/Choose";
import LatestCrops from "./Homelayout/LatestCrops";
import Works from "./Homelayout/Works";
import News from "./Homelayout/News";
import Services from "./Homelayout/Services";
import FarmTips from "./Homelayout/FarmTips";

const HomePage = () => {
  const [crops, setCrops] = useState([]);

  useEffect(() => {
    fetch(
      "https://krishi-link-app-server-i8y3zfe9y-rabuil-islams-projects.vercel.app/crops"
    )
      .then((res) => res.json())
      .then((data) => {
        // Sort by _id descending (latest first) and take 6
        const latest = data
          .sort((a, b) => b._id.localeCompare(a._id))
          .slice(0, 6);
        setCrops(latest);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      {/* Hero Slider Section */}
      <Herosection></Herosection>

      <Choose></Choose>

      {/* Latest Crops Section */}
      <section className=" px-5">
        <h2 className="text-2xl font-semibold mb-4"></h2>
        <div>
          <LatestCrops crops={crops} />
        </div>
      </section>

      {/* How it Works Section */}
      <section className="">
        <Works></Works>
      </section>

      {/* Agro News Section */}
      <section>
        <News></News>
      </section>

      <section>
        <Services></Services>
      </section>

      {/* Extra Section */}
      <section className="mt-10 px-5 py-5 bg-green-50">
        <FarmTips></FarmTips>
      </section>
    </div>
  );
};

export default HomePage;
