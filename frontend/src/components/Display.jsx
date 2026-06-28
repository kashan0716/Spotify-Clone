import React, { useEffect, useRef, useContext } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import DisplayHome from "./DisplayHome";
import DisplayAlbum from "./DisplayAlbum";
import { PlayerContext } from "../context/PlayerContext";

const Display = () => {
  const { albumsData } = useContext(PlayerContext);

  const displayRef = useRef();
  const location = useLocation();

  const isAlbum = location.pathname.includes("album");
  const albumId = isAlbum ? location.pathname.split("/").pop() : "";

  const album = albumsData.find((x) => x._id == albumId);

  const bgColor = album?.bgColour || "#121212";

  useEffect(() => {
    if (displayRef.current) {
      if (isAlbum) {
        displayRef.current.style.background = `
          linear-gradient(
            180deg,
            ${bgColor} 0%,
            rgba(18,18,18,0.96) 35%,
            #121212 100%
          )
        `;
      } else {
        displayRef.current.style.background =
          "linear-gradient(180deg,#1a1a1a 0%, #141414 50%, #121212 100%)";
      }
    }
  }, [bgColor, isAlbum]);

  return (
    <div
      ref={displayRef}
      className="
      h-full
      w-full
      overflow-y-auto
      overflow-x-hidden

      px-3 sm:px-5 md:px-6 lg:px-8
      pt-4 md:pt-6
      pb-32 md:pb-28

      text-white
      rounded-2xl

      transition-all duration-500 ease-in-out

      no-scrollbar
      "
    >
      <Routes>
        <Route path="/" element={<DisplayHome />} />

        <Route path="/album/:id" element={<DisplayAlbum album={album} />} />
      </Routes>
    </div>
  );
};

export default Display;
