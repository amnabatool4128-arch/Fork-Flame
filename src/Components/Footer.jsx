import React from "react";
import {
  FaLocationDot,
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaLocationArrow,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Brand Info */}
          <div>
            <h1 className="text-xl font-semibold mb-4 text-dark">
              Fork & <span className="text-primary">Flame</span>
            </h1>
            <p className="text-dark">
              Experience the finest culinary journey in the heart of the city.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h1 className="text-xl font-semibold mb-4 text-dark">
              Quick Links
            </h1>
            <ul className="space-y-2 text-dark">
              <li className="hover:text-primary cursor-pointer transition">
                <a href="#home">Home</a>
              </li>
              <li className="hover:text-primary cursor-pointer transition">
                <a href="#about">About</a>
              </li>
              <li className="hover:text-primary cursor-pointer transition">
                <a href="#menu">Menu</a>
              </li>
              <li className="hover:text-primary cursor-pointer transition">
                <a href="#reservation">Reservation</a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h1 className="text-xl font-semibold mb-4 text-dark">
              Contact Info
            </h1>
            <ul className="space-y-4 text-dark">
              <li className="flex items-center gap-3">
                <FaLocationDot />
                123 Gourmet Street, NY 10001
              </li>
              <li className="flex items-center gap-3">
                <FaPhone />
                (123) 456-7890
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope />
                info@forkandflame.com
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h1 className="text-xl font-semibold mb-4 text-dark">
              Subscribe to Newsletter
            </h1>
            <div className="flex w-full">
              <input
                type="email"
                placeholder="Your Email"
                className="px-4 py-2 rounded-l-lg text-black outline-none w-full placeholder:text-xs"
              />
              <button className="px-4 py-2 bg-primary text-white rounded-r-lg cursor-pointer flex items-center justify-center">
                <FaLocationArrow />
              </button>
            </div>

            {/* Social Icons */}
            <div className="flex gap-4 mt-6">
              <h1 className="text-xl font-bold text-dark">Follow us</h1>
              <div className="text-2xl w-10 h-10 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition">
                <FaFacebookF />
              </div>
              <div className="text-2xl w-10 h-10 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition">
                <FaInstagram />
              </div>
              <div className="text-2xl w-10 h-10 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition">
                <FaTwitter />
              </div>
              <div className="text-2xl w-10 h-10 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:opacity-80 transition">
                <FaLinkedinIn />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t py-4 border-gray-300 mt-6 text-center text-gray-500 text-sm">
          <p className="text-dark/50 text-center">© 2025 Fork&Flame. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
