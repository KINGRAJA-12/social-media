import React, { useEffect, useState } from "react";
import { IoIosCloseCircle } from "react-icons/io";
import PostGrid from "../components/PostGrid";
import ReelGrid from "../components/ReelsGrid";
import Comment from "../components/Comment";
import { Link, useParams } from "react-router-dom";
import { useUser } from "../hooks/useUser";
import { ClipLoader } from "react-spinners";
import { useAuth } from "../hooks/useAuth";

const Otherprofile = () => {
  const [activeTab, setActiveTab] = useState("posts");
  const [postCommentVis, setPostCommentVis] = useState(null);
  const [type, setType] = useState("post");

  const { user,Img } = useAuth();
  const { id } = useParams();

  const {
    otherUser,
    fetchUserById,
    otherPost,
    isFetchPost,
    isFetchOtherUser,
    fetchPostByUser,
    fetchOtherUserReel,
    isFetchOtherReel,
    otherReel,
    addFollow,
    removeFollow,
    getFollowers,
    getFollowing,
    follower,
    following,
    isFetchingFollowers,
    isFetchingFollowing
  } = useUser();

  const placeholderImage =Img;
  const isUserFollowing = follower?.some(f => f.id === user?.id);

  const handleFollowToggle = async () => {
    if (!id) return;
    if (isUserFollowing) {
      await removeFollow(id);
    } else {
      await addFollow(id);
    }
    getFollowers(id);
  };

  const handlePostCommentVis = (id,post, type) => {
    setPostCommentVis(id);
    setType(type);
  };

  useEffect(() => {
    if (id) {
      fetchUserById(id);
      fetchPostByUser(id);
      fetchOtherUserReel(id);
      getFollowers(id);
      getFollowing(id);
    }
  }, [id]);

  if (isFetchOtherUser) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <ClipLoader size={50} />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen">
      <div className="flex flex-col border-b p-4">
        <div className="flex flex-row items-center justify-between">
          <div className="w-24 h-24 rounded-full overflow-hidden">
            <img
              src={
                otherUser?.user?.profile?.url
                  ? `${otherUser?.user?.profile.url}`
                  : placeholderImage
              }
              alt="avatar"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 flex justify-around">
            <div className="flex flex-col items-center">
              <span className="font-bold text-lg">
                {(otherPost?.length || 0) + (otherReel?.length || 0)}
              </span>
              <span className="text-sm">Posts</span>
            </div>
            <Link to={`/followers/${id}`} className="flex flex-col items-center">
              <span className="font-bold text-lg">
                {follower.length||otherUser?.user?.followers?.length || 0}
              </span>
              <span className="text-sm">Followers</span>
            </Link>
            <Link to={`/following/${id}`} className="flex flex-col items-center">
              <span className="font-bold text-lg">
                {following.length||otherUser?.user?.following?.length || 0}
              </span>
              <span className="text-sm">Following</span>
            </Link>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <span className="font-semibold text-lg">
            {otherUser?.user?.name || "Unknown"}
          </span>
          <div className="flex gap-2">
            {otherUser?.user?.id !== user?.id && (
              <button
                onClick={handleFollowToggle}
                className={`flex-1 py-1 font-semibold rounded-md cursor-pointer ${
                  isUserFollowing
                    ? "border border-red-500 text-red-500"
                    : "border border-green-500 text-green-500"
                }`}
              >
                {isUserFollowing ? "Unfollow" : "Follow"}
              </button>
            )}
            <Link to={`/chat/${otherUser?.user?.id}`} className="flex-1 border text-center rounded-md py-1 font-semibold">
              Chat
            </Link>
          </div>
        </div>
      </div>
      <div className="flex border-b mt-2">
        <button
          className={`flex-1 py-2 text-center font-semibold cursor-pointer ${
            activeTab === "posts" ? "border-b-2 border-black" : "text-gray-500"
          }`}
          onClick={() => setActiveTab("posts")}
        >
          Posts
        </button>
        <button
          className={`flex-1 py-2 text-center font-semibold cursor-pointer ${
            activeTab === "reels" ? "border-b-2 border-black" : "text-gray-500"
          }`}
          onClick={() => setActiveTab("reels")}
        >
          Reels
        </button>
      </div>
      {activeTab === "posts" ? (
        otherPost?.length > 0 ? (
          <PostGrid
            post={otherPost}
            handlePostCommentVis={handlePostCommentVis}
            loading={isFetchPost}
          />
        ) : (
          <div className="p-4 text-center text-gray-500">No Posts Found</div>
        )
      ) : otherReel?.length > 0 ? (
        <ReelGrid
          reels={otherReel}
          handleReelCommentVis={handlePostCommentVis}
          loading={isFetchOtherReel}
        />
      ) : (
        <div className="p-4 text-center text-gray-500">No Reels Found</div>
      )}
     {postCommentVis && ( <Comment userId={user?.id} id={postCommentVis} handlePostCommentVis={handlePostCommentVis} type={type} /> )}
    </div>
  );
};

export default Otherprofile;
