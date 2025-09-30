import React from "react";
import { ClipLoader } from "react-spinners";
import Comment from "./../components/Comment"
const ReelGrid = ({ count = 9,type="Reels",reels,loading,handleReelCommentVis }) => {
    if (loading) return (
    <div className="flex justify-center items-center h-32">
      <ClipLoader size={30} color="#555" />
    </div>
  );
  return (
    <div className="grid grid-cols-3 gap-1 mt-1 p-1">
      {reels&&reels.length>0?reels.map((data, index) => (
        <button
          key={data?.id}
          onClick={()=>handleReelCommentVis(data?.id,data,"reel")}
          className="w-full h-32 bg-gray-300 flex items-center cursor-pointer justify-center text-gray-500"
        >
             <img
              src={data?.thumnailUrl}
              alt={data?.description || "Post image"}
              className="w-full h-full object-cover"
            />
        </button>
      )): <div className="col-span-3 text-center text-gray-500 py-4">
          No {type.toLowerCase()} uploaded
        </div>}
    </div>
  );
};

export default ReelGrid;
