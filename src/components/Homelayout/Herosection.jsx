"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const Herosection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const autoplayDelay = 7000;

  const slides = [
    {
      type: "image",
      mediaUrl:
        "https://i.pinimg.com/736x/bd/a5/e2/bda5e2a411b87e0dc47feec461adb919.jpg",
      title: "High Quality Fresh Organic Foods",
      subtitle: "Discover the magic of sustainable agriculture.",
      welcome: "Welcome to Krishi Link",
      shortTitle: "Organic & Healthy",
    },
    {
      type: "image",
      mediaUrl:
        "https://static.vecteezy.com/system/resources/thumbnails/051/805/106/small/tractor-spraying-pesticides-copy-space-free-space-for-text-farm-field-with-young-sprouts-background-rural-landscape-photo.jpg",
      title: "Organic Food Delivery",
      subtitle: "From Our Farm to Your Table, Fresh & Fast.",
      welcome: "Welcome to Krishi Link",
      shortTitle: "Agriculture Leader",
    },
    {
      type: "image",
      mediaUrl:
        "https://t4.ftcdn.net/jpg/03/57/54/77/360_F_357547735_aTZvm1ec8Uzgsd1aTukmFiOw4iXX2aKS.jpg",
      title: "Natural & Eco Products",
      subtitle: "Sustainably Sourced Goods for a Better Tomorrow.",
      welcome: "Welcome to Krishi Link",
      shortTitle: "Natural & Eco Products",
    },
  ];

  const slideRefs = useRef([]);
  const contentRefs = useRef([]);

  // Preload images
  useEffect(() => {
    slides.forEach((slide) => {
      if (slide.type === "image") {
        const img = new Image();
        img.src = slide.mediaUrl;
      }
    });
  }, []);

  // GSAP animations
  useEffect(() => {
    slideRefs.current.forEach((el, i) => {
      if (!el) return;

      gsap.to(el, {
        opacity: i === activeIndex ? 1 : 0,
        duration: 1.8,
        zIndex: i === activeIndex ? 10 : 1,
        scale: i === activeIndex ? 1 : 1.05,
        ease: "power2.inOut",
      });

      if (i === activeIndex) {
        gsap.to(el, { borderTop: "3px solid white", duration: 0.8 });
      } else {
        gsap.to(el, { borderTop: "none", duration: 0.5 });
      }

      if (i === activeIndex && contentRefs.current[i]) {
        const content = contentRefs.current[i];

        gsap.set(content.children, { clearProps: "all" });

        const tl = gsap
          .timeline({ defaults: { duration: 1.0, ease: "power3.out" } })
          .fromTo(
            content.children[0],
            { y: -30, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1 },
            0.2
          )
          .fromTo(
            content.children[1],
            { y: -40, opacity: 0, scale: 0.9 },
            { y: 0, opacity: 1, scale: 1 },
            0.5
          )
          .fromTo(
            content.children[2],
            { y: -30, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1 },
            0.8
          )
          .fromTo(
            content.children[3],
            { opacity: 0, scale: 0.8 },
            { opacity: 1, scale: 1, duration: 0.8 },
            1.1
          );

        if (typeof ScrollTrigger !== "undefined") {
          ScrollTrigger.create({
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: true,
            onUpdate: (self) => {
              gsap.to(content, { y: -self.progress * 100, ease: "none" });
            },
          });
        }
      }
    });

    const navIndicators = document.querySelectorAll(".nav-number");
    gsap.to(navIndicators, { scale: 1, opacity: 0.5, duration: 0.5 });
    gsap.to(navIndicators[activeIndex], {
      scale: 1.2,
      opacity: 1,
      textShadow: "0 0 10px rgba(255,255,255,0.8)",
      duration: 0.5,
    });
  }, [activeIndex]);

  // Autoplay
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, autoplayDelay);

    return () => clearInterval(interval);
  }, [autoplayDelay]);

  const goToSlide = useCallback((index) => {
    setActiveIndex(index);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % slides.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Custom styles
  const style = `
    .hero-container {
      width: 100%;
      height: 100vh;
      overflow: hidden;
      padding-bottom: 100px;
    }
    .text-shadow {
        text-shadow: 2px 2px 6px rgba(0, 0, 0, 0.7);
    }
    .nav-container {
      position: absolute;
      bottom: 20px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 50;
      display: flex;
      background: transparent;
    }
    .nav-item {
      text-align: center;
      margin: 0 30px;
      cursor: pointer;
      transition: all 0.3s ease;
    }
    .nav-number {
      color: #fff;
      opacity: 0.7;
      font-weight: bold;
      font-size: 1.5rem;
    }
    .nav-text {
      color: #fff;
      opacity: 0.6;
      font-size: 0.8rem;
      text-transform: uppercase;
      margin-top: 2px;
    }
    .nav-item.active .nav-number {
        opacity: 1;
        transform: scale(1.1);
        text-shadow: 0 0 10px rgba(255,255,255,0.8);
    }
    .gsap-content-wrapper > * {
        opacity: 0;
    }
  `;

  return (
    <div className="bg-gray-900 min-h-screen">
      <style>{style}</style>

      {/* Slider Container */}
      <div className="hero-container relative">
        {slides.map((s, index) => (
          <div
            key={index}
            ref={(el) => (slideRefs.current[index] = el)}
            className={`absolute inset-0 w-full h-full hero-slide ${
              index === activeIndex ? "active" : ""
            }`}
            style={{
              opacity: index === activeIndex ? 1 : 0,
              zIndex: index === activeIndex ? 10 : 1,
            }}
          >
            <img
              className="absolute inset-0 w-full h-full object-cover"
              src={s.mediaUrl}
              alt={s.title}
            />

            <div className="absolute inset-0 bg-black/60 z-20" />

            <div className="relative z-30 flex flex-col items-center justify-center h-full text-center p-4 md:p-12 text-white">
              <div
                className="max-w-4xl gsap-content-wrapper"
                ref={(el) => (contentRefs.current[index] = el)}
              >
                <p className="text-base md:text-lg tracking-widest uppercase mb-4 text-shadow">
                  {s.welcome}
                </p>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 text-shadow">
                  {s.title}
                </h1>

                <p className="text-lg md:text-2xl mb-10 text-shadow">
                  {s.subtitle}
                </p>

                <a
                  href="#discover"
                  className="inline-flex items-center px-8 py-3 bg-white text-gray-900 font-semibold rounded-full shadow-lg uppercase text-sm discover-button"
                >
                  Discover More
                </a>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation */}
        <div className="nav-container">
          {slides.map((s, i) => (
            <div
              key={i}
              className={`nav-item ${i === activeIndex ? "active" : ""}`}
              onClick={() => goToSlide(i)}
            >
              <span className="nav-number">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="nav-text">{s.shortTitle}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Herosection;
