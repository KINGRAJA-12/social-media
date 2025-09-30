import React, { useRef, useEffect } from "react";
import { AiOutlineLike } from "react-icons/ai";
import { FaRegComment } from "react-icons/fa";
import { ClipLoader } from "react-spinners";
import img from "../assets/OIP.png"
let image =img;

const ReelCard = ({ data, isActive, audioEnabled, user, handleLike, isReelsLike }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current) return;
    if (isActive) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
    }
    videoRef.current.muted = !audioEnabled;
  }, [isActive, audioEnabled]);

  return (
    <div className="relative h-screen w-full snap-start flex-shrink-0 bg-black">
      <video
        ref={videoRef}
        src={data?.videoUrl}
        className="w-full h-full object-cover"
        loop
        playsInline
        controls
      />
      <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6 text-white">
        <button
          disabled={isReelsLike}
          onClick={() => handleLike(data?.id)}
          className={`flex items-center gap-1 cursor-pointer text-xl ${
            data?.likes?.some((u) => u?.id === user?.id) ? "text-red-500" : ""
          } hover:text-red-500`}
        >
          {isReelsLike ? (
            <ClipLoader size={16} />
          ) : (
            <>
              <AiOutlineLike />
              <span>{data?.likes?.length || 0}</span>
            </>
          )}
        </button>

        <button className="text-3xl">
          <FaRegComment />
        </button>
      </div>
      <div className="absolute flex flex-row gap-2 left-4 bottom-20 text-white">
        <div className="w-10 h-10 rounded-full overflow-hidden">
          <img src={image} alt="" className="w-full h-full" />
        </div>
        <div>
          <h2 className="font-semibold">@{data?.user?.username}</h2>
          <p className="text-sm">{data?.caption}</p>
        </div>
      </div>
    </div>
  );
};

export default ReelCard;
