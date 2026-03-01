import React, { useState, useRef } from "react";
import Header from "../Header";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Helmet } from "react-helmet";
import { motion } from "framer-motion";
import { toast } from "react-toastify";
import "./custom.css";
import { Link } from "react-router-dom";
import { faXmark } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";

function RaymondPage1() {
  const [fileName, setFileName] = useState(null);
  const fileInputRef = useRef(null);
  const [docName, setDocName] = useState(null);
  const docInputRef = useRef(null);
  const navigate = useNavigate();
  const [businessType, setBusinessType] = useState("");

  // Form submit

  const handleSubmit = (e) => {
    e.preventDefault();

    const selected = document.querySelector(
      'input[name="businessType"]:checked',
    );

    if (!selected) {
      toast.error("Please select a business type!");
      return;
    }

    toast.success("Form submitted successfully!");

    setTimeout(() => {
      navigate("/raymond-page2");
    }, 800);
  };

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
        <title>Raymond || Page-1</title>
      </Helmet>
      <Header></Header>
      <main className="pt-16 overflow-x-hidden">
        <section className="py-8">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
            <motion.div
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[60px] lg:gap-[83px]"
            >
              {/* Left */}
              <motion.div variants={leftVariant}>
                <div className="">
                  {/* Welcome Heading */}

                  <h1 className="text-[18px] md:text-[22px]  font-bold text-[#EC1A3B] md:text-left text-center">
                    Welcome to Raymond Support Desk
                  </h1>

                  {/* Raise a ticket Button */}
                  <motion.div
                    variants={activeVariant}
                    initial="hidden"
                    animate="visible"
                    className="mt-[20px] md:mt-[29px]"
                  >
                    <Link to="/">
                      <h2 className="arrow-shape w-full lg:w-[449px] h-[37px] bg-[#EC1A3B] text-white flex items-center justify-center md:justify-start font-medium text-[15px]  transition-transform duration-300 easy-in-out hover:translate-x-2">
                        <span className="px-0 md:px-4 font-medium text-[15px] ">
                          Raise a ticket
                        </span>
                      </h2>
                    </Link>
                  </motion.div>

                  {/* Raise  ticket */}

                  <div className="group mt-[16px] ">
                    <Link to="/raymond-page2">
                      <h2 className="text-[#EC1A3B] font-medium text-[15px] text-center md:text-left transition-transform duration-300  easy-in-out hover:translate-x-2 hover:bg-[#EC1A3B26] hover:px-0   w-full lg:w-[449px] h-[37px] flex items-center justify-center md:justify-start">
                        <span className="px-0 md:px-4 font-medium text-[15px] ">
                          Raised Ticket
                        </span>
                      </h2>
                    </Link>
                  </div>
                </div>
              </motion.div>

              {/* Right */}

              <motion.div className="" variants={rightVariant}>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Business Type */}

                  <div className="md:mt-[107px] lg:mt-[67px]">
                    <label className="block mb-[13px] font-medium text-[#EC1A3B] text-[11px]">
                      Select business Type
                    </label>

                    <div className="flex gap-[10px]">
                      {/* Suiting */}

                      <label className="flex-1 md:flex-none  md:w-[59px] cursor-pointer">
                        <input
                          type="radio"
                          name="businessType"
                          value="suiting"
                          onChange={(e) => setBusinessType(e.target.value)}
                          className="hidden peer"
                        />
                        <div
                          className="w-full h-[38px] border border-[1px] border-[#888888] text-[10px] rounded-[9px]
                    
                      flex items-center justify-center transition-transform duration-300 hover:scale-105  hover:border-[#EC1A3B] px-4 md:px-0 
        peer-checked:bg-[#EC1A3B]
        peer-checked:text-white
        peer-checked:border-[#EC1A3B]"
                        >
                          Suiting
                        </div>
                      </label>

                      {/* Raymond Home */}

                      <label className="flex-1 md:flex-none  md:w-[102px] cursor-pointer">
                        <input
                          type="radio"
                          name="businessType"
                          value="raymond-home"
                          className="hidden peer"
                          onChange={(e) => setBusinessType(e.target.value)}
                        />
                        <div
                          className="w-full h-[38px] border border-[1px] border-[#888888] text-[10px] rounded-[9px]
                    
                      flex items-center justify-center transition-transform duration-300 hover:scale-105 hover:border-[#EC1A3B] px-4 md:px-0 
        peer-checked:bg-[#EC1A3B]
        peer-checked:text-white
        peer-checked:border-[#EC1A3B]"
                        >
                          Raymond Home
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Complaint Type */}

                  <div className="mt-[24px]">
                    <label className="block mb-[13px] font-medium text-[#EC1A3B] text-[11px]">
                      Complaint type
                    </label>
                    <input
                      type="text"
                      className="w-full lg:w-[426px] h-[38px] border border-[1px] border-[#888888] placeholder:text-[10px] text-[13px] rounded-[9px]
                    
                      flex items-center justify-center transition-transform duration-300 hover:scale-105 px-4 focus:outline-none hover:border-[#EC1A3B] focus:border-[#EC1A3B] cursor-pointer  placeholder:text-[#888888]"
                      placeholder="Select complaint type"
                    />
                  </div>

                  {/* Comments */}

                  <div className="mt-[23px]">
                    <textarea
                      className="w-full lg:w-[350px] h-[85px]  border border-[1px] border-[#888888] placeholder:text-[10px] text-[13px] rounded-[9px]
                    
                      flex items-center justify-center transition-transform duration-300 hover:scale-105 px-4 py-2 focus:outline-none hover:border-[#EC1A3B] focus:border-[#EC1A3B] cursor-pointer placeholder:text-[#888888]"
                      rows="4"
                      placeholder="Add your comments..."
                    ></textarea>
                  </div>

                  {/* Upload Image */}

                  <div className="mt-[24px]">
                    <label className="block mb-[13px] font-medium text-[#EC1A3B] text-[11px]">
                      Upload Image
                    </label>

                    <label
                      className="
    w-full lg:w-[426px] h-[38px]
      border border-[#888888]
      rounded-[9px]
      flex items-center justify-between
      px-4
      text-[10px]
      cursor-pointer
      transition-transform  duration-300 hover:scale-105 
      hover:border-[#EC1A3B]
      focus-within:border-[#EC1A3B]
  "
                    >
                      <span
                        className={`truncate ${
                          fileName
                            ? "text-black text-[13px] font-medium"
                            : "text-[#888888] text-[10px]"
                        }`}
                      >
                        {fileName || "Select File"}
                      </span>

                      {fileName && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setFileName(null);

                            if (fileInputRef.current) {
                              fileInputRef.current.value = "";
                            }
                          }}
                          className=" text-gray-400 hover:text-red-600 text-sm "
                        >
                          <FontAwesomeIcon icon={faXmark} />
                        </button>
                      )}

                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setFileName(file.name);
                          }
                        }}
                      />
                    </label>
                  </div>

                  {/* Upload File */}
                  <div className="mt-[24px]">
                    <label className="block mb-[13px] font-medium text-[#EC1A3B] text-[11px]">
                      Upload Audio
                    </label>

                    <label
                      className="
    w-full lg:w-[426px] h-[38px]
      border border-[#888888]
      rounded-[9px]
      flex items-center justify-between
      px-4
      text-[10px]
      cursor-pointer
      transition-transform  duration-300 hover:scale-105 
      hover:border-[#EC1A3B]
      focus-within:border-[#EC1A3B]
  "
                    >
                      <span
                        className={`truncate ${
                          docName
                            ? "text-black text-[13px] font-medium"
                            : "text-[#888888] text-[10px]"
                        }`}
                      >
                        {docName || "Select File"}
                      </span>

                      {docName && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.preventDefault();
                            setDocName(null);

                            if (docInputRef.current) {
                              docInputRef.current.value = "";
                            }
                          }}
                          className=" text-gray-400 hover:text-red-600 text-sm cursor-pointer"
                        >
                          <FontAwesomeIcon icon={faXmark} />
                        </button>
                      )}

                      <input
                        ref={docInputRef}
                        type="file"
                        accept=".pdf,.doc,.docx,.xls,.xlsx"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setDocName(file.name);
                          }
                        }}
                      />
                    </label>
                  </div>

                  {/* Submit */}

                  <div className="mt-[42px] flex w-full justify-center ">
                    <div className="w-full lg:w-[350px] flex  md:justify-center xl:justify-start items-center">
                      <button
                        type="submit"
                        className="w-full  md:w-[179px] h-[45px] bg-[#EC1A3B] text-white
                 flex items-center justify-center
                 font-bold text-[14px]
                 transition-transform duration-300 hover:scale-105
                 rounded-[8px] cursor-pointer"
                      >
                        SUBMIT
                      </button>
                    </div>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          </div>
        </section>
      </main>
    </>
  );
}

export default RaymondPage1;
