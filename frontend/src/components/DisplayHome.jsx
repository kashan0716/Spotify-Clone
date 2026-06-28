import React, { useContext } from "react";
import Navbar from "./Navbar";
import AlbumItem from "./AlbumItem";
import SongItem from "./SongItem";
import { PlayerContext } from "../context/PlayerContext";

const DisplayHome = () => {
  const { songsData, albumsData } = useContext(PlayerContext);

  return (
    <>
      <Navbar />

      {/* Featured Albums */}
      <div className="mb-10 mt-6">
        <div className="flex items-center justify-between mb-5">
          <h1 className="font-bold text-xl sm:text-2xl md:text-3xl tracking-tight text-white">
            Featured Albums
          </h1>
        </div>

        <div className="relative">
          <div
            className="
            flex
            gap-3 md:gap-5
            overflow-x-auto
            pb-4
            scroll-smooth
            no-scrollbar
            "
          >
            {albumsData.map((item, index) => (
              <AlbumItem
                key={index}
                name={item.name}
                desc={item.desc}
                id={item._id}
                image={item.image}
              />
            ))}
          </div>

          {/* Optional fade (UX hint) */}
          <div className="absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-[#121212] to-transparent pointer-events-none"></div>
        </div>
      </div>

      {/* Recently Played */}
      <div className="mb-10">
        <div className="flex items-center justify-between mb-5">
          <h1 className="font-bold text-xl sm:text-2xl md:text-3xl tracking-tight text-white">
            Recently Played
          </h1>
        </div>

        <div className="relative">
          <div
            className="
            flex
            gap-3 md:gap-5
            overflow-x-auto
            pb-4
            scroll-smooth
            no-scrollbar
            "
          >
            {songsData.map((item, index) => (
              <SongItem
                key={index}
                name={item.name}
                desc={item.desc}
                id={item._id}
                image={item.image}
              />
            ))}
          </div>

          {/* Optional fade (UX hint) */}
          <div className="absolute right-0 top-0 h-full w-10 bg-gradient-to-l from-[#121212] to-transparent pointer-events-none"></div>
        </div>
      </div>
    </>
  );
};

export default DisplayHome;
