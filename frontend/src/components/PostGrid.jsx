import React from "react";
import { ClipLoader } from "react-spinners";

const PostGrid = ({ type = "Post", loading, post,handlePostCommentVis, }) => {
  if (loading) return (
    <div className="flex justify-center items-center h-32">
      <ClipLoader size={30} color="#555" />
    </div>
  );

  return (
    <div className="grid grid-cols-3 gap-1 mt-1 p-1">
      {post && post.length > 0 ? (
        post.map((data) => (
          <button
            key={data?.id}
            onClick={()=>handlePostCommentVis(data?.id,data,"post")}
            className="w-full cursor-pointer h-32 bg-gray-200 flex items-center justify-center text-gray-500"
          >
            <img
              src={data?.postUrl}
              alt={data?.description || "Post image"}
              className="w-full h-full object-cover"
            />
          </button>
        ))
      ) : (
        <div className="col-span-3 text-center text-gray-500 py-4">
          No {type.toLowerCase()} uploaded
        </div>
      )}
    </div>
  );
};

export default PostGrid;
