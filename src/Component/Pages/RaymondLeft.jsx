import React from 'react'

import { Link } from 'react-router-dom';
import { motion } from "framer-motion";
import {
 
} from "@fortawesome/free-solid-svg-icons";
import './custom.css'

function RaymondLeft() {
  

  const buttonVariant = {
    hidden: { x: "-60%", opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        delay: 0.8, 
        duration: 0.5,
        ease: "easeOut",
      },
    },
  };
  return (
    <>
      <div className="">
        <h1 className="text-[22px]  font-bold text-[#EC1A3B] md:text-left text-center">
          Welcome to Raymond Support Desk
        </h1>
        <motion.div
  variants={buttonVariant}
  initial="hidden"
  animate="visible" className="mt-[20px] md:mt-[29px]">
          <Link
            to="#"
            className="arrow-shape w-full lg:w-[449px] h-[37px] bg-[#EC1A3B] text-white flex items-center justify-center md:justify-start font-medium text-[15px]  transition-transform duration-300 easy-in-out hover:translate-x-2"
          >
            <span className="px-0 md:px-4 font-medium text-[15px] ">
              Raise a ticket
            </span>
          </Link>
        </motion.div>

        <div className="mt-[16px] px-0 md:px-4 ">
          <h2 className="text-[#EC1A3B] font-medium text-[15px] text-center md:text-left">
            Raised Ticket
          </h2>
        </div>
      </div>
    </>
  );
}

export default RaymondLeft
