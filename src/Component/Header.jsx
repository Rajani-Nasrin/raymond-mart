import logo from "../assets/images/raymond-logo.png"
import icon1 from "../assets/images/home-icon.png"
import icon2 from "../assets/images/bag-icon.png";
import icon3 from "../assets/images/book-icon.png";
import icon4 from "../assets/images/logout-icon.png";

import { useState } from "react";
;
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faBars,
  faXmark,
 
} from "@fortawesome/free-solid-svg-icons";

import { Link, useNavigate } from "react-router-dom";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [knowUsMobileOpen, setKnowUsMobileOpen] = useState(false);


  const navigate = useNavigate();


const goToSection = (section) => {
  navigate("/", { state: { scrollTo: section } });
};


  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 overflow-hidden lg:overflow-visible  shadow-md overflow-hidden">
        <nav className="h-[70px] bg-white flex items-center transition-all duration-300 justify-between ">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between w-full">
            {/* Logo */}
            <div className=" flex items-center justify-center bg-white rounded-full  relative z-50 ">
              <Link to="/">
                {" "}
                <img
                  src={logo}
                  alt="Logo"
                  className="h-[42px] md:h-[48px] w-auto object-contain"
                />
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden lg:flex  transform  space-x-4">
              <div className="mr-6">
                <p className="text-[13px] text-right">
                  Welcome!
                  <span className="font-semibold">
                    {" "}
                    Anuj Demo | SUITING
                  </span>{" "}
                  <br />
                  Use ID:<span className="font-semibold"> S3SOYZPZ</span>
                </p>
              </div>
              <Link
                to="/"
                className="nav-link  font-normal flex items-center cursor-pointer    "
              >
                <img
                  src={icon1}
                  alt="Logo"
                  className="h-[22px] w-[22px] transition-transform duration-300 hover:scale-105 object-contain"
                />
              </Link>
              <Link
                to="/"
                className="nav-link  font-normal flex items-center cursor-pointer"
              >
                <img
                  src={icon2}
                  alt="Logo"
                  className="  h-[22px] w-[22px] transition-transform duration-300 hover:scale-105  object-contain"
                />
              </Link>

              <Link
                to="/"
                className="nav-link text-[15px] font-normal flex items-center cursor-pointer"
              >
                <img
                  src={icon3}
                  alt="Logo"
                  className="h-[22px] w-[22px] transition-transform duration-300 hover:scale-105 object-contain"
                />
              </Link>
              <Link
                to="/"
                className="nav-link text-[15px] font-normal flex items-center cursor-pointer"
              >
                <img
                  src={icon4}
                  alt="Logo"
                  className="h-[22px] w-[22px] transition-transform duration-300 hover:scale-105 object-contain"
                />
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <div className="lg:hidden flex">
              <button
                onClick={() => setIsOpen(true)}
                className="text-[22px] text-black"
              >
                <FontAwesomeIcon icon={faBars} />
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Overlay */}
        <div
          className={`fixed inset-0 transition-opacity duration-300 lg:hidden   ${
            isOpen ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Mobile Slide Menu */}
        <div
          className={`fixed top-[71px] left-0 w-[280px] bg-white shadow-md transform transition-transform duration-300 h-full z-[999] lg:hidden ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Close */}
          <div className="flex justify-end px-8 ">
            <button
              onClick={() => {
                setIsOpen(false);
                setKnowUsMobileOpen(false);
              }}
              className="text-[22px]"
            >
              <FontAwesomeIcon icon={faXmark} />
            </button>
          </div>

          {/* Mobile Menu */}
          <div className="flex flex-col items-start gap-6 px-8">
            <Link to="/" onClick={() => setIsOpen(false)}>
              <div className="flex gap-4 transition-transform duration-300 hover:scale-105 ">
                <img
                  src={icon1}
                  alt="Logo"
                  className="h-[22px] w-[22px] transition-transform duration-300 hover:scale-105 object-contain"
                />
                <span className="text-[#EC1A3B] font-bold text-[15px]">
                  Home
                </span>
              </div>
            </Link>

            <Link to="#" onClick={() => setIsOpen(false)}>
              <div className="flex gap-4 transition-transform duration-300 hover:scale-105 ">
                <img
                  src={icon2}
                  alt="Logo"
                  className="h-[22px] w-[22px] transition-transform duration-300 hover:scale-105 object-contain"
                />
                <span className="text-[#EC1A3B] font-bold text-[15px]">
                  Shop
                </span>
              </div>
            </Link>
            <Link to="#" onClick={() => setIsOpen(false)}>
              <div className="flex gap-4 transition-transform duration-300 hover:scale-105 ">
                <img
                  src={icon3}
                  alt="Logo"
                  className="h-[22px] w-[22px] transition-transform duration-300 hover:scale-105 object-contain"
                />
                <span className="text-[#EC1A3B] font-bold text-[15px]">
                  Collections
                </span>
              </div>
            </Link>
            <Link to="#" onClick={() => setIsOpen(false)}>
              <div className="flex gap-4 transition-transform duration-300 hover:scale-105 ">
                <img
                  src={icon4}
                  alt="Logo"
                  className="h-[22px] w-[22px] transition-transform duration-300 hover:scale-105 object-contain"
                />
                <span className="text-[#EC1A3B] font-bold text-[15px]">
                  Logout
                </span>
              </div>
            </Link>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
