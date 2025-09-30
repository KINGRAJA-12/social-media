import React, { useRef, useEffect, useState } from "react";
import { AiOutlineLike, AiFillLike } from "react-icons/ai";
import { FaRegComment } from "react-icons/fa";
import { ClipLoader } from "react-spinners";
import Comment from "../components/Comment";
import { useAuth } from "../hooks/useAuth";
import { useHome } from "../hooks/useHome";
import img from "./../assets/OIP.png"
import { useReels } from "../hooks/useReels";
let image =img
const ReelCard = ({
  data,
  isActive,
  audioEnabled,
  user,
  handleLike,
  isReelsLike,
  handlePostCommentVis,
}) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (!videoRef.current) return;

    if (isActive) {
      videoRef.current.play().catch(() => {});
    } else {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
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
        muted
      />
      <div className="absolute right-4 bottom-24 flex flex-col items-center gap-6 text-white">
        <button
          disabled={isReelsLike}
          onClick={() => handleLike(data?.id)}
          className={`flex flex-col items-center gap-1 text-xl cursor-pointer ${
            data?.likes?.some((u) => u?.id === user?.id) ? "text-red-500" : ""
          } hover:text-red-500`}
        >
          {isReelsLike ? (
            <ClipLoader size={16} />
          ) : (
            <>
              {data?.likes?.some((u) => u?.id === user?.id) ? (
                <AiFillLike />
              ) : (
                <AiOutlineLike />
              )}
              <span>{data?.likes?.length || 0}</span>
            </>
          )}
        </button>
        <button
          className="text-3xl cursor-pointer"
          onClick={() => handlePostCommentVis(data?.id, data, "reel")}
        >
          <FaRegComment />
        </button>
      </div>
      <div className="absolute flex flex-row gap-2 left-4 bottom-20 text-white">
        <div className="w-10 h-10 rounded-full overflow-hidden">
          <img src={data?.user?.profile?.url||image} alt="" className="w-full h-full" />
        </div>
        <div>
          <h2 className="font-semibold">{data?.user?.name}</h2>
          <p className="text-sm">{data?.describtion}</p>
        </div>
      </div>
    </div>
  );
};
const Reels = () => {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [audioEnabled, setAudioEnabled] = useState(false);
  const { fetchHomeReel, homeReel, isHomeFetchReel } = useHome();
  const [postCommentVis, setPostCommentVis] = useState(null);
  const { addLikeReels, isReelsLike } = useReels();
  const { user } = useAuth();
  const [type, setType] = useState("reel");

  const handleLike = async (id) => {
    await addLikeReels(id);
  };

  const handlePostCommentVis = (id, post, type) => {
    setPostCommentVis(id);
    setType(type);
  };

  useEffect(() => {
    fetchHomeReel();
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting) setActiveIndex(index);
        });
      },
      { threshold: 0.75 }
    );

    const reels = containerRef.current.querySelectorAll(".snap-start");
    reels.forEach((r, i) => {
      r.dataset.index = i;
      observer.observe(r);
    });

    return () => observer.disconnect();
  }, [homeReel]);
  const enableAudio = () => {
    if (!audioEnabled) {
      setAudioEnabled(true);
      const activeVideo = containerRef.current?.querySelectorAll("video")[
        activeIndex
      ];
      if (activeVideo) {
        activeVideo.muted = false;
        activeVideo.play().catch(() => {});
      }
    }
  };

  if (isHomeFetchReel) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <ClipLoader size={50} />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      onClick={enableAudio}
      className="h-screen w-full snap-y snap-mandatory overflow-y-scroll"
    >
      {homeReel && homeReel.length > 0 ? (
        homeReel.map((video, index) => (
          <ReelCard
            key={video?.id}
            data={video}
            isActive={activeIndex === index}
            audioEnabled={audioEnabled}
            user={user}
            handleLike={handleLike}
            isReelsLike={isReelsLike}
            handlePostCommentVis={handlePostCommentVis}
          />
        ))
      ) : (
        <div className="text-center text-gray-500 py-10">No reels present</div>
      )}

      {postCommentVis && (
        <Comment
          userId={null}
          id={postCommentVis}
          handlePostCommentVis={handlePostCommentVis}
          type="reel"
        />
      )}
    </div>
  );
};

export default Reels;
