import React, { useContext } from "react";
import { assets } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";

const Player = () => {
  const {
    track,
    seekBar,
    seekBg,
    playStatus,
    play,
    pause,
    time,
    previous,
    next,
    seekSong,
  } = useContext(PlayerContext);

  return track ? (
    <div className="w-full h-full flex flex-col justify-center px-3 md:px-6 bg-[#121212] rounded-2xl mb-2">
      {/* Top Row */}
      <div className="flex items-center w-full">
        {/* LEFT — Song Info */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <img
            className="w-10 h-10 rounded object-cover"
            src={track.image}
            alt=""
          />

          <div className="overflow-hidden">
            <p className="text-sm font-medium truncate text-white">
              {track.name}
            </p>
            <p className="text-xs text-gray-400 truncate">{track.desc}</p>
          </div>
        </div>
        {/* CENTER — Controls */}
        {/* Controls */}{" "}
        <div className="flex items-center justify-center gap-4 w-[20%]">
          {" "}
          <img
            onClick={previous}
            className="w-4 cursor-pointer opacity-70 hover:opacity-100 transition"
            src={assets.prev_icon}
            alt=""
          />{" "}
          {playStatus ? (
            <img
              onClick={pause}
              className="w-6 cursor-pointer"
              src={assets.pause_icon}
              alt=""
            />
          ) : (
            <img
              onClick={play}
              className="w-6 cursor-pointer"
              src={assets.play_icon}
              alt=""
            />
          )}{" "}
          <img
            onClick={next}
            className="w-4 cursor-pointer opacity-70 hover:opacity-100 transition"
            src={assets.next_icon}
            alt=""
          />{" "}
        </div>{" "}
        {/* Spacer */} <div className="w-[40%]"></div>{" "}
      </div>

      {/* Seek Bar (CENTERED + SMALL) */}
      <div className="flex items-center justify-center gap-2 mt-2 w-full max-w-[500px] mx-auto">
        <p className="text-[10px] text-gray-400 whitespace-nowrap">
          {time.currentTime.minute}:{time.currentTime.second}
        </p>

        <div
          ref={seekBg}
          onClick={seekSong}
          className="flex-1 h-[2px] bg-white/20 rounded-full cursor-pointer"
        >
          <hr
            ref={seekBar}
            className="h-[2px] border-none bg-green-500 rounded-full"
          />
        </div>

        <p className="text-[10px] text-gray-400 whitespace-nowrap">
          {track.duration}
        </p>
      </div>
    </div>
  ) : null;
};

export default Player;
