import React, { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";

const SongItem = ({ name, image, desc, id }) => {
  const { playWithId } = useContext(PlayerContext);

  return (
    <div
      onClick={() => playWithId(id)}
      className="
      min-w-[140px]
      sm:min-w-[160px]
      md:min-w-[190px]
      p-3
      rounded-xl
      cursor-pointer
      bg-[#181818]
      hover:bg-[#222222]
      transition
      "
    >
      {/* Image (FIXED SIZE) */}
      <div className="w-full aspect-square overflow-hidden rounded-lg">
        <img
          className="
          w-full h-full
          object-cover
          transition duration-300
          hover:scale-105
          "
          src={image}
          alt=""
        />
      </div>

      {/* Text */}
      <div className="mt-3">
        <p className="font-medium text-sm truncate text-white">{name}</p>

        <p className="mt-1 text-gray-400 text-xs line-clamp-2">{desc}</p>
      </div>
    </div>
  );
};

export default SongItem;
