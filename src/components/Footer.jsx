"use client";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FiMail, FiPhone } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="relative mt-20 text-white bg-gradient-to-b from-[#1c4728] to-[#14331d] pt-20 pb-10 overflow-hidden">
      {/* Top subtle pattern */}
      <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/green-dust-and-scratches.png')]"></div>

      {/* Floating Leaf Decoration */}
      <div className="absolute right-0 top-0 opacity-20 w-64 h-64 bg-[url('https://png.pngtree.com/png-vector/20220623/ourmid/pngtree-organic-leaf-eco-green-illustration-png-image_5220207.png')] bg-contain bg-no-repeat animate-pulse"></div>

      {/* CONTENT */}
      <div className="relative container mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Newsletter */}
          <div className="backdrop-blur-lg bg-white/10 rounded-2xl p-6 border border-white/10 shadow-lg">
            <h3 className="text-xl font-semibold mb-3">Subscribe</h3>
            <p className="text-sm text-gray-200 mb-5">
              Join our newsletter for updates, tips & farming insights!
            </p>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-xl mb-3 bg-white text-black outline-none text-sm"
            />

            <button className="w-full py-3 rounded-xl font-semibold bg-gradient-to-r from-green-400 to-green-600 hover:opacity-90 transition">
              Subscribe →
            </button>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Useful Links</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Our Services
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Team Members
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  FAQs
                </a>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-gray-300">
              <li>
                <a href="#" className="hover:text-white">
                  Latest News
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Agriculture Tips
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Projects
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact + Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">KrishiLink</h4>
            <p className="text-sm text-gray-300 mb-4">
              Connecting farmers & buyers through technology to build a stronger
              agriculture ecosystem.
            </p>

            {/* contact */}
            <div className="space-y-3 mb-6">
              <p className="flex items-center gap-2 text-sm">
                <FiMail size={18} className="text-green-300" />{" "}
                support@krishilink.com
              </p>
              <p className="flex items-center gap-2 text-sm">
                <FiPhone size={18} className="text-green-300" /> +880 1700 000
                000
              </p>
            </div>

            {/* social icons */}
            <div className="flex gap-4 text-white">
              <a
                href="#"
                className="p-2 rounded-full bg-white/10 hover:bg-green-500/80 transition"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-white/10 hover:bg-green-500/80 transition"
              >
                <FaXTwitter size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-white/10 hover:bg-green-500/80 transition"
              >
                <FaLinkedinIn size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-white/10 hover:bg-green-500/80 transition"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="#"
                className="p-2 rounded-full bg-white/10 hover:bg-green-500/80 transition"
              >
                <FaYoutube size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* bottom */}
        <div className="text-center mt-16 text-xs text-gray-300 border-t border-white/10 pt-6">
          © {new Date().getFullYear()} KrishiLink. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
