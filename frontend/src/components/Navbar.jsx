import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <>
      {/* Top Bar */}
      <div className="w-full flex justify-between items-center">
        {/* Navigation Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(-1)}
            className="
            w-8 h-8
            flex items-center justify-center
            rounded-full
            bg-black/40
            hover:bg-white/10
            transition
            "
          >
            <img
              className="w-4 opacity-80 cursor-pointer"
              src={assets.arrow_left}
              alt=""
            />
          </button>

          <button
            onClick={() => navigate(1)}
            className="
            w-8 h-8
            flex items-center justify-center
            rounded-full
            bg-black/40
            hover:bg-white/10
            transition
            "
          >
            <img
              className="w-4 opacity-80 cursor-pointer"
              src={assets.arrow_right}
              alt=""
            />
          </button>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3">
          <p
            className="
            hidden md:block
            px-4 py-1.5
            rounded-full
            text-sm
            font-medium
            bg-white
            text-black
            cursor-pointer
            hover:opacity-90
            transition
            "
          >
            Explore
          </p>

          <div
            className="
            w-8 h-8
            rounded-full
            bg-green-500
            flex items-center justify-center
            text-black
            text-sm font-semibold
            cursor-pointer
            "
          >
            K
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 mt-5 overflow-x-auto">
        <p
          className="
          px-3 py-1.5
          rounded-full
          text-sm
          font-medium
          whitespace-nowrap
          bg-white
          text-black
          "
        >
          All
        </p>
      </div>
    </>
  );
};

export default Navbar;
