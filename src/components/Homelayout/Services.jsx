"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

import {
  FaLeaf,
  FaTrophy,
  FaStar,
  FaArrowRight,
  FaTractor,
} from "react-icons/fa";
import { GiFarmer } from "react-icons/gi";

import AOS from "aos";
import "aos/dist/aos.css";

const Services = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const serviceCards = [
    {
      image:
        "https://demo2.themelexus.com/agrile/wp-content/uploads/2024/11/service-4.jpg",
      icon: <FaTractor className="text-3xl text-green-700" />,
      title: "Harvest Concepts",
      description:
        "Why Choose Our Services Lorem ipsum is simply free text used by copytyping.",
      link: "#",
    },
    {
      image:
        "https://demo2.themelexus.com/agrile/wp-content/uploads/2024/11/service-5.jpg",
      icon: <GiFarmer className="text-3xl text-green-700" />,
      title: "Nutrition Solutions",
      description:
        "Why Choose Our Services Lorem ipsum is simply free text used by copytyping.",
      link: "#",
    },
    {
      image:
        "https://demo2.themelexus.com/agrile/wp-content/uploads/2024/11/service-7.jpg",
      icon: <FaLeaf className="text-3xl text-green-700" />,
      title: "Organic Products",
      description:
        "Why Choose Our Services Lorem ipsum is simply free text used by copytyping.",
      link: "#",
    },
    {
      image:
        "https://demo2.themelexus.com/agrile/wp-content/uploads/2024/11/service-2.jpg",
      icon: <FaTrophy className="text-3xl text-green-700" />,
      title: "Quality Control",
      description:
        "Why Choose Our Services Lorem ipsum is simply free text used by copytyping.",
      link: "#",
    },
  ];

  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* LEFT SECTION */}
          <div className="lg:w-1/3" data-aos="fade-right">
            <p className="flex items-center text-sm font-semibold text-green-700 uppercase mb-2">
              <FaLeaf className="mr-2" /> OUR SERVICE
            </p>

            <h2 className="text-4xl font-extrabold text-[#1e2939] leading-tight mb-6">
              What We Provide
            </h2>

            <div className="p-6 border-l-4 border-green-700 bg-white rounded-lg shadow-md">
              <div className="flex items-center space-x-4">
                <FaTrophy className="text-6xl text-green-700" />
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Best Service
                  </h3>
                  <p className="text-gray-600 text-sm">
                    National Best Service Awards
                  </p>
                  <div className="flex text-yellow-500 mt-1 text-sm">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <span className="ml-2 text-gray-700 font-semibold">
                      5/5 For The Agile Service
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="lg:w-2/3 w-full">
            <Swiper
              modules={[Autoplay]}
              slidesPerView={1}
              loop
              centeredSlides
              autoplay={{ delay: 3000, disableOnInteraction: false }}
              spaceBetween={20}
              breakpoints={{
                768: { slidesPerView: 2, spaceBetween: 30 },
              }}
            >
              {serviceCards.map((service, index) => (
                <SwiperSlide key={index}>
                  <div
                    className="bg-white rounded-xl shadow-lg relative overflow-hidden group"
                    data-aos="fade-up"
                    data-aos-delay={index * 150}
                  >
                    <div className="relative w-full h-60">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    {/* Content Box */}
                    <div className="absolute inset-x-0 bottom-[-60px] bg-white p-6 rounded-xl shadow-xl mx-6 transform group-hover:-translate-y-16 transition-all duration-300">
                      <div className="flex justify-between items-center mb-4">
                        <div className="bg-green-100 p-3 rounded-full">
                          {service.icon}
                        </div>
                        <a
                          href={service.link}
                          className="bg-green-700 hover:bg-green-800 text-white p-3 rounded-full"
                        >
                          <FaArrowRight />
                        </a>
                      </div>

                      <h3 className="text-xl font-bold text-center">
                        {service.title}
                      </h3>
                      <p className="text-sm text-gray-600 text-center">
                        {service.description}
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
