import React from 'react'
import Header from "../Header";

import { Link } from 'react-router-dom';
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import "./custom.css";



function RaymondPage2() {
  // Animation

  const leftVariant = {
    hidden: { x: "-100%", opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const rightVariant = {
    hidden: { x: "100%", opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };
  const activeVariant = {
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
      <Helmet>
        <title>Raymond || Page-2</title>
      </Helmet>
      <Header></Header>
      <main className="pt-16  overflow-x-hidden">
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
            <motion.div
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-[51px]"
            >
              {/* Left */}
              <motion.div variants={leftVariant}>
                <div className="">
                  {/* Welcome Heading */}
                  <h1 className="text-[18px] md:text-[22px]  font-bold text-[#EC1A3B] md:text-left text-center">
                    Welcome to Raymond Support Desk
                  </h1>
                  <div className="mt-[20px] md:mt-[62px]  ">
                    <Link to="/">
                      <h2 className="text-[#EC1A3B] font-medium text-[15px] text-center md:text-left transition-transform duration-300  easy-in-out hover:translate-x-2 hover:bg-[#EC1A3B26] hover:px-4   w-full lg:w-[449px] h-[37px] flex items-center justify-center md:justify-start ">
                        Raise a ticked
                      </h2>
                    </Link>
                  </div>
                  {/* Raise  ticket Active */}
                  <motion.div
                    variants={activeVariant}
                    initial="hidden"
                    animate="visible"
                    className="mt-[16px] md:mt-[17px]"
                  >
                    <Link to="/raymond-page2">
                      <h2 className="arrow-shape w-full lg:w-[449px] h-[37px] bg-[#EC1A3B] text-white flex items-center justify-center md:justify-start font-medium text-[15px]  transition-transform duration-300 easy-in-out hover:translate-x-2">
                        <span className="px-0 md:px-4 font-medium text-[15px] ">
                          Raised Ticket
                        </span>
                      </h2>
                    </Link>
                  </motion.div>
                </div>
              </motion.div>
              {/* Right */}
              <motion.div className="" variants={rightVariant}>
                <div className=" flex flex-col gap-[16px] md:gap-[26px]">
                  {/* Single Ticket Card */}
                  <div className="">
                    <div className="mt-[10px] md:mt-[26px] ">
                      <h1 className="text-[#EC1A3B] font-bold text-[22px] text-center md:text-left">
                        Raised ticket ( 09 )
                      </h1>
                    </div>

                    {/* Ticket-1 */}

                    <div className="flex flex-col md:flex-row gap-[16px] md:gap-[26px] mt-[16px] md:mt-[26px] border-b py-2 border-[#77777763]">
                      {/* Date Circle */}
                      <div className="w-[44.4px] h-[44.4px]  bg-[#EC1A3B26] flex flex-col items-center justify-center  text-[#EC1A3B] rounded-full text-center">
                        <span className="font-semibold text-[8.4px]">
                          02 <br /> JAN
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 flex flex-col gap-[6px]">
                        {/* Ticket Number */}
                        <h3 className="text-[13.2px] font-medium text-[#EC1A3B]">
                          Ticket No{" "}
                          <span className="font-semibold">909888</span> <br />
                          <span className="text-[#888888] text-[12px] font-semibold">
                            {" "}
                            BU:Raymond Home
                          </span>
                        </h3>

                        {/* Title */}
                        <h3 className="mt-[15px] text-[12px] font-extrabold text-[#777777]">
                          The suiting batch not working properly
                        </h3>

                        {/* Description */}
                        <p className="text-[10.8px] text-[#000000]  mt-[6px] font-normal">
                          i want to inform that the batch is not working
                          properly in sutuing dispacted order id
                        </p>

                        {/* Bottom Links */}
                        <div className="flex gap-[23.4px] mt-[14.6px] text-[13.2px] font-medium text-[#EC1A3B]">
                          <Link
                            to="/attached-files"
                            className="hover:underline cursor-pointer transition-transform duration-200 hover:scale-105"
                          >
                            Attached files
                          </Link>

                          <Link
                            to="/play-audio"
                            className="hover:underline cursor-pointer transition-transform duration-200 hover:scale-105"
                          >
                            Play audio
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Ticket-2 */}

                    <div className="flex flex-col md:flex-row  flex  gap-[16px] md:gap-[26px]   mt-[16px] md:mt-[26px] border-b py-2 border-[#77777763]">
                      {/* Date Circle */}
                      <div className="w-[44.4px] h-[44.4px]  bg-[#EC1A3B26] flex flex-col items-center justify-center  text-[#EC1A3B] rounded-full text-center">
                        <span className="font-semibold text-[8.4px]">
                          02 <br /> JAN
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 flex flex-col gap-[6px]">
                        {/* Ticket Number */}
                        <h3 className="text-[13.2px] font-medium text-[#EC1A3B]">
                          Ticket No{" "}
                          <span className="font-semibold">709888</span> <br />
                          <span className="text-[#888888] text-[12px] font-semibold">
                            {" "}
                            BU : Suiting
                          </span>
                        </h3>

                        {/* Title */}
                        <h3 className="mt-[15px] text-[12px] font-extrabold text-[#777777]">
                          The suiting batch not working properly
                        </h3>

                        {/* Description */}
                        <p className="text-[10.8px] text-[#000000]  mt-[6px] font-normal">
                          i want to inform that the batch is not working
                          properly in sutuing dispacted order id
                        </p>

                        {/* Bottom Links */}
                        <div className="flex gap-[23.4px] mt-[14.6px] text-[13.2px] font-medium text-[#EC1A3B]">
                          <Link
                            to="/attached-files"
                            className="hover:underline cursor-pointer transition-transform duration-200 hover:scale-105"
                          >
                            Attached files
                          </Link>

                          <Link
                            to="/play-audio"
                            className="hover:underline cursor-pointer transition-transform duration-200 hover:scale-105"
                          >
                            Play audio
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Ticket-3 */}

                    <div className="flex flex-col md:flex-row  flex  gap-[16px] md:gap-[26px]   mt-[16px] md:mt-[26px] border-b py-2 border-[#77777763]">
                      {/* Date Circle */}
                      <div className="w-[44.4px] h-[44.4px]  bg-[#EC1A3B26] flex flex-col items-center justify-center  text-[#EC1A3B] rounded-full text-center">
                        <span className="font-semibold text-[8.4px]">
                          02 <br /> JAN
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 flex flex-col gap-[6px]">
                        {/* Ticket Number */}
                        <h3 className="text-[13.2px] font-medium text-[#EC1A3B]">
                          Ticket No{" "}
                          <span className="font-semibold">209888</span> <br />
                          <span className="text-[#888888] text-[12px] font-semibold">
                            {" "}
                            BU : Suiting
                          </span>
                        </h3>

                        {/* Title */}
                        <h3 className="mt-[15px] text-[12px] font-extrabold text-[#777777]">
                          The suiting batch not working properly
                        </h3>

                        {/* Description */}
                        <p className="text-[10.8px] text-[#000000]  mt-[6px] font-normal">
                          i want to inform that the batch is not working
                          properly in sutuing dispacted order id
                        </p>

                        {/* Bottom Links */}
                        <div className="flex gap-[23.4px] mt-[14.6px] text-[13.2px] font-medium text-[#EC1A3B]">
                          <Link
                            to="/attached-files"
                            className="hover:underline cursor-pointer transition-transform duration-200 hover:scale-105"
                          >
                            Attached files
                          </Link>

                          <Link
                            to="/play-audio"
                            className="hover:underline cursor-pointer transition-transform duration-200 hover:scale-105"
                          >
                            Play audio
                          </Link>
                        </div>
                      </div>
                    </div>

                    {/* Ticket-4 */}

                    <div className="flex flex-col md:flex-row  flex  gap-[16px] md:gap-[26px]  mt-[16px] md:mt-[26px] border-b py-2 border-[#77777763]">
                      {/* Date Circle */}
                      <div className="w-[44.4px] h-[44.4px]  bg-[#EC1A3B26] flex flex-col items-center justify-center  text-[#EC1A3B] rounded-full text-center">
                        <span className="font-semibold text-[8.4px]">
                          02 <br /> JAN
                        </span>
                      </div>

                      {/* Content */}

                      <div className="flex-1 flex flex-col gap-[6px]">
                        {/* Ticket Number */}

                        <h3 className="text-[13.2px] font-medium text-[#EC1A3B]">
                          Ticket No{" "}
                          <span className="font-semibold">909888</span> <br />
                          <span className="text-[#888888] text-[12px] font-semibold">
                            {" "}
                            BU : Suiting
                          </span>
                        </h3>

                        {/* Title */}
                        <h3 className="mt-[15px] text-[12px] font-extrabold text-[#777777]">
                          The suiting batch not working properly
                        </h3>

                        {/* Description */}
                        <p className="text-[10.8px] text-[#000000]  mt-[6px] font-normal">
                          i want to inform that the batch is not working
                          properly in sutuing dispacted order id
                        </p>

                        {/* Bottom Links */}
                        <div className="flex gap-[23.4px] mt-[14.6px] text-[13.2px] font-medium text-[#EC1A3B]">
                          <Link
                            to="/attached-files"
                            className="hover:underline cursor-pointer transition-transform duration-200 hover:scale-105"
                          >
                            Attached files
                          </Link>

                          <Link
                            to="/play-audio"
                            className="hover:underline cursor-pointer transition-transform duration-200 hover:scale-105"
                          >
                            Play audio
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

export default RaymondPage2