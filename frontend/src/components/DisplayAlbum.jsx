import React, { useContext, useEffect, useState } from "react";
import Navbar from "./Navbar";
import { useParams } from "react-router-dom";
import { assets } from "../assets/assets";
import { PlayerContext } from "../context/PlayerContext";

const DisplayAlbum = ({ album }) => {
  const { id } = useParams();
  const [albumData, setAlbumData] = useState("");

  const { playWithId, albumsData, songsData } = useContext(PlayerContext);

  useEffect(() => {
    const foundAlbum = albumsData.find((item) => item._id === id);
    if (foundAlbum) setAlbumData(foundAlbum);
  }, [id, albumsData]);

  return albumData ? (
    <>
      <Navbar />

      {/* Album Header */}
      <div className="mt-8 md:mt-10 flex flex-col md:flex-row md:items-end gap-6 md:gap-8">
        <img
          className="
          w-40 sm:w-48 md:w-56 lg:w-60
          rounded-xl
          shadow-lg
          "
          src={albumData.image}
          alt=""
        />

        <div className="flex flex-col gap-2">
          <p className="text-xs text-gray-400 uppercase tracking-wide">
            Playlist
          </p>

          <h2
            className="
            text-3xl sm:text-4xl md:text-5xl lg:text-6xl
            font-bold leading-tight
          "
          >
            {albumData.name}
          </h2>

          <p className="text-gray-400 text-sm md:text-base max-w-[500px]">
            {albumData.desc}
          </p>
        </div>
      </div>

      {/* Table Header */}
      <div
        className="
        grid grid-cols-[2fr_1fr_0.5fr]
        sm:grid-cols-[3fr_2fr_1fr_0.5fr]
        mt-8 mb-2 px-2
        text-gray-400 text-xs
        border-b border-white/10 pb-2
      "
      >
        <p>
          <b className="mr-4">#</b>Title
        </p>
        <p>Album</p>
        <p className="hidden sm:block">Date</p>
        <img className="m-auto w-4 opacity-60" src={assets.clock_icon} alt="" />
      </div>

      {/* Song List */}
      {songsData
        .filter((item) => item.album === album.name)
        .map((item, index) => (
          <div
            onClick={() => playWithId(item._id)}
            key={index}
            className="
            grid grid-cols-[2fr_1fr_0.5fr]
            sm:grid-cols-[3fr_2fr_1fr_0.5fr]
            items-center gap-2
            px-2 py-2
            rounded-lg
            text-gray-300
            hover:bg-white/5
            transition
            cursor-pointer
            "
          >
            {/* Song Info */}
            <div className="flex items-center gap-3 overflow-hidden">
              <span className="text-gray-400 text-sm w-4">{index + 1}</span>

              <img
                className="w-10 rounded object-cover"
                src={item.image}
                alt=""
              />

              <p className="truncate text-white text-sm">{item.name}</p>
            </div>

            {/* Album Name */}
            <p className="truncate text-sm text-gray-400">{albumData.name}</p>

            {/* Date */}
            <p className="hidden sm:block text-sm text-gray-400">5 days ago</p>

            {/* Duration */}
            <p className="text-center text-sm text-gray-400">{item.duration}</p>
          </div>
        ))}
    </>
  ) : null;
};

export default DisplayAlbum;
