import React from "react";
import { assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full p-3 flex flex-col gap-3 text-gray-300">
      {/* Top Section */}
      <div
        className="bg-[#121212] rounded-2xl p-2 
        border border-white/10 
        shadow-lg backdrop-blur-md"
      >
        {/* Home */}
        <div
          onClick={() => navigate("/")}
          className="flex items-center gap-4 px-4 py-3 rounded-xl 
          cursor-pointer 
          hover:bg-white/10 hover:text-white 
          transition-all duration-200 group"
        >
          <img
            className="w-5 opacity-70 group-hover:opacity-100 transition"
            src={assets.home_icon}
            alt=""
          />
          <p className="font-medium text-sm tracking-wide">Home</p>
        </div>

        {/* Search */}
        <div
          className="flex items-center gap-4 px-4 py-3 rounded-xl 
          cursor-pointer 
          hover:bg-white/10 hover:text-white 
          transition-all duration-200 group"
        >
          <img
            className="w-5 opacity-70 group-hover:opacity-100 transition"
            src={assets.search_icon}
            alt=""
          />
          <p className="font-medium text-sm tracking-wide">Search</p>
        </div>
      </div>

      {/* Library */}
      <div
        className="flex-1 bg-[#121212] rounded-2xl 
        border border-white/10 
        shadow-lg 
        overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
          <div className="flex items-center gap-3">
            <img className="w-5 opacity-70" src={assets.stack_icon} alt="" />
            <p className="font-semibold text-sm text-white">Your Library</p>
          </div>

          <div className="flex items-center gap-2">
            <div className="p-2 rounded-full hover:bg-white/10 cursor-pointer transition-all">
              <img
                className="w-4 opacity-70 hover:opacity-100 transition"
                src={assets.arrow_icon}
                alt=""
              />
            </div>

            <div className="p-2 rounded-full hover:bg-white/10 cursor-pointer transition-all">
              <img
                className="w-4 opacity-70 hover:opacity-100 transition"
                src={assets.plus_icon}
                alt=""
              />
            </div>
          </div>
        </div>

        {/* Playlist Card */}
        <div className="p-3">
          <div
            className="bg-gradient-to-br from-[#1f1f1f] to-[#181818] 
            rounded-xl p-4 flex flex-col gap-3 
            border border-white/10 
            hover:bg-[#242424] 
            transition-all duration-300"
          >
            <h1 className="font-semibold text-sm text-white leading-5">
              Create your first playlist
            </h1>

            <p className="text-gray-400 text-xs">It's easy, we will help you</p>

            <button
              className="px-4 py-2 mt-2 
              bg-white text-black text-xs md:text-sm 
              rounded-full font-semibold 
              hover:scale-105 active:scale-95 
              transition-all duration-200 cursor-pointer"
            >
              Create Playlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
