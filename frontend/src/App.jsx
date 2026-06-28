import { useContext } from "react";
import Sidebar from "./components/Sidebar";
import Player from "./components/Player";
import Display from "./components/Display";
import { PlayerContext } from "./context/PlayerContext";

const App = () => {
  const { audioRef, track, songsData } = useContext(PlayerContext);

  return (
    <div className="h-screen bg-black text-white overflow-hidden">
      {songsData.length !== 0 ? (
        <>
          <div className="h-[86%] flex gap-3 p-2 md:p-3 lg:p-4">
            {/* Sidebar - hidden on mobile */}
            <div className="hidden md:block md:w-[28%] lg:w-[22%] xl:w-[20%] h-full">
              <div className="h-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#181818] to-[#111111] border border-white/5 shadow-2xl backdrop-blur-lg">
                <Sidebar />
              </div>
            </div>

            {/* Main Display */}
            <div className="w-full md:w-[72%] lg:w-[78%] xl:w-[80%] h-full">
              <div className="h-full rounded-2xl overflow-hidden bg-gradient-to-b from-[#1a1a1a] via-[#141414] to-[#111111] border border-white/5 shadow-2xl backdrop-blur-lg">
                <Display />
              </div>
            </div>
          </div>

          {/* Player */}
          <div className="h-[15%] px-2 md:px-3 lg:px-4 pb-5">
            <div className="h-full w-full rounded-2xl bg-gray-600  border-white] mb">
              <Player />
            </div>
          </div>
        </>
      ) : (
        ""
      )}

      <audio ref={audioRef} src={track ? track.file : ""} preload="auto" />
    </div>
  );
};

export default App;
