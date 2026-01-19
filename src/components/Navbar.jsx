import React from "react";
import { BsFillSunFill } from "react-icons/bs";
import { FaUser } from "react-icons/fa6";
import { BsGearFill } from "react-icons/bs";
const Navbar = () => {
  return (
    <>
      <div className="nav flex items-center justify-between gap-[100px] h-[90px] border-b-[1px] border-gray-800 px-[100px]">
        <div className="logo">
          <h3 className="text-[25px] font-[700] sp-text">UIForge</h3>
        </div>
        <div className="icons flex item-center gap-[15px] ">
          <div className="icon"><BsFillSunFill /></div>
          <div className="icon"><FaUser /></div>
          <div className="icon"><BsGearFill /></div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
