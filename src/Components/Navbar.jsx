import React, { useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  return (
    <div className="shadow-md sticky top-0 z-50 backdrop-blur-3xl">
      <div className="container mx-auto px-6 sm:px-8 md:px-12 lg:px-24">
        <div className="flex justify-between items-center py-8">
          {/* logo */}
          <div className="flex items-center text-2xl font-bold">
            <img className="w-12 h-12" src="./logo2.png" alt="Logo" />
            <h1 className="text-primary text-xl font-bold">
              Fork&<span className="text-accent">Flame</span>
            </h1>
          </div>
          {/* Nav links(Hidden on small screen)*/}
          <nav className="hidden md:flex items-center space-x-6 text-dark font-semibold">
            <a
              className="hover:text-primary transition duration-300"
              href="#home"
            >
              Home
            </a>
            <a
              className="hover:text-primary transition duration-300"
              href="#about"
            >
              About
            </a>
            <a
              className="hover:text-primary transition duration-300"
              href="#menu"
            >
              Menu
            </a>
            <a
              className="hover:text-primary transition duration-300"
              href="#reservation"
            >
              Reservation
            </a>
            <a
              className="hover:text-primary transition duration-300"
              href="#contact"
            >
              Contact
            </a>
          </nav>
          {/*Mobile menu button (visible on mobile screen)*/}
          <div className="md:hidden">
            {showMenu ? (
              <FaXmark
                onClick={() => setShowMenu(!showMenu)}
                className="text-2xl cursor-pointer"
              />
            ) : (
              <FaBars
                onClick={() => setShowMenu(!showMenu)}
                className="text-2xl cursor-pointer"
              />
            )}
          </div>
        </div>
      </div>

      {showMenu && (
        <div className="md:hidden flex flex-col items-center space-y-6 py-20 h-screen">
          <a
            onClick={() => setShowMenu(!showMenu)}
            className="hover:text-primary transition duration-300"
            href="#home"
          >
            Home
          </a>
          <a
            onClick={() => setShowMenu(!showMenu)}
            className="hover:text-primary transition duration-300"
            href="#about"
          >
            About
          </a>
          <a
            onClick={() => setShowMenu(!showMenu)}
            className="hover:text-primary transition duration-300"
            href="#menu"
          >
            Menu
          </a>
          <a
            onClick={() => setShowMenu(!showMenu)}
            className="hover:text-primary transition duration-300"
            href="#reservation"
          >
            Reservation
          </a>
          <a
            onClick={() => setShowMenu(!showMenu)}
            className="hover:text-primary transition duration-300"
            href="#contact"
          >
            Contact
          </a>
        </div>
      )}
    </div>
  );
};

export default Navbar;
