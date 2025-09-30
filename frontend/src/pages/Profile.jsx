import React, { useEffect, useState } from "react";
import { IoIosCloseCircle } from "react-icons/io";
import { AiOutlinePlus } from "react-icons/ai";
import PostGrid from "../components/PostGrid";
import ReelGrid from "../components/ReelsGrid";
import { useAuth } from "../hooks/useAuth";
import { usePost } from "../hooks/usePoth";
import { ClipLoader } from "react-spinners";
import Comment from "../components/Comment";
import { Link } from "react-router-dom";
import { useUser } from "../hooks/useUser";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("posts");
  let {user}=useAuth();
  let [postCommentVis,setPostCommentVis]=useState(null);
  let [postVisData,setPostVisData]=useState(null);
   const [type,setType]=useState("post");
  let handlePostCommentVis=(id,post,type)=>{
    setPostCommentVis(id)
    setType(type)
  }

  const [profileImage, setProfileImage] = useState("");
  const [showPostModal, setShowPostModal] = useState(false);
  const [postFile, setPostFile] = useState(null);
  const [postDesc, setPostDesc] = useState("");
  const [postimg,setPostimg]=useState(null);
  let [reelvideo,setReelVideo]=useState(null);
  let {myReels,myPost,getAllMyPost,getMyReels,isFetching,isLoading,isPosting,uploadPost,uploadReels,isReesing}=usePost();
  const [showReelModal, setShowReelModal] = useState(false);
  const [reelFile, setReelFile] = useState(null);
  const [reelDesc, setReelDesc] = useState("");
  let {fetchUser,updateProfile,isUpdate,Img}=useAuth();
  let getVideoThumbnail=(file, timeInSeconds = 1) =>{
  return new Promise((resolve, reject) => {
    try {
      const video = document.createElement("video");
      video.preload = "metadata";
      video.src = URL.createObjectURL(file);
      video.crossOrigin = "anonymous";
      video.onloadeddata = () => {
        video.currentTime = timeInSeconds;
      };
      video.onseeked = () => {
        const canvas = document.createElement("canvas");
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        canvas.toBlob(
          (blob) => {
            resolve(blob); 
          },
          "image/jpeg",
          0.8
        );
      };

      video.onerror = () => {
        reject("Error loading video");
      };
    } catch (err) {
      reject(err);
    }
  });
}
let {getFollowers,getFollowing,follower,following,isFetchingFollowers,isFetchingFollowing}=useUser();
  const handleVideoFileChange = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;
    setReelVideo(file)
    setReelFile(URL.createObjectURL(file));
  };
  const handlePostFileChange=(e,type)=>{
    const file=e.target.files[0]
    if(!file)return
    setPostimg(file)
    setPostFile(URL.createObjectURL(file));
  }
  let handleUploadPost=async()=>{
    await uploadPost(postimg,postDesc);
    setShowPostModal(false)
    setPostFile(null)
    setPostimg(null)
    setPostDesc('');
  }
  const handleReelUpload=async()=>{
    let thumnail=await getVideoThumbnail(reelvideo)
    await uploadReels(reelvideo,thumnail,reelDesc);
    setShowReelModal(false);
    setReelVideo(null);
    setReelDesc('');
    setReelFile(null)

  }
  const handleProfileChange = async(e) => {
    const file = e.target.files[0];
    if (file) setProfileImage(URL.createObjectURL(file));
    await updateProfile(file);
  };
  useEffect(()=>{
    getAllMyPost();
  },[])
  useEffect(()=>{
    console.log(user?.id)
    getMyReels(user?.id);
    getFollowers(user?.id);
    getFollowing(user?.id);
  },[])

  return (
    <div className="w-full min-h-screen">
      <div className="flex flex-col p-4">
        <div className="flex flex-row items-center justify-between">
          <div className="relative w-24 h-24 rounded-full overflow-hidden">
            <img
            src={
              profileImage
              ? profileImage
              : user?.profile?.url
              ? user.profile.url
              : Img}
              alt="avatar"
              className="w-full h-full object-cover"/>

            <label className="absolute inset-0 bg-opacity-25 flex items-center justify-center cursor-pointer opacity-0 hover:opacity-100 transition-opacity rounded-full">
              <AiOutlinePlus className=" text-2xl" />
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleProfileChange}
              />
            </label>
          </div>

          <div className="flex-1 flex justify-around">
            <div className="flex flex-col items-center">
              <span className="font-bold text-lg">{myPost.length+myReels.length||0}</span>
              <span className="text-sm text-gray-500">Posts</span>
            </div>
            <Link  to={`/followers/${user?.id}`} className="flex flex-col items-center">
              <span className="font-bold text-lg">{follower?.length||user?.followers?.length||"0"}</span>
              <span className="text-sm text-gray-500">Followers</span>
            </Link>
            <Link to={`/following/${user?.id}`} className="flex flex-col items-center">
              <span className="font-bold text-lg">{following.length||user?.following?.length||"0"}</span>
              <span className="text-sm text-gray-500">Following</span>
            </Link>
          </div>
        </div>
        <div className="mt-4 flex flex-col gap-2">
          <span className="font-semibold text-lg">{user?.name||"unknown"}</span>
          <div className="flex gap-2">
            <button
              className="flex-1 border border-gray-300 rounded-md py-1 font-semibold cursor-pointer"
              onClick={() => setShowPostModal(true)}
            >
              Add Post
            </button>
            <button
              className="flex-1 border border-gray-300 rounded-md py-1 font-semibold cursor-pointer"
              onClick={() => setShowReelModal(true)}
            >
              Add Reels
            </button>
          </div>
        </div>
      </div>
      <div className="flex border-b border-gray-300 mt-2">
        <button
          className={`flex-1 py-2 text-center font-semibold cursor-pointer ${
            activeTab === "posts" ? "border-b-2 border-black" : "text-gray-500"
          }`}
          onClick={() => setActiveTab("posts")}
        >
          Your Posts
        </button>
        <button
          className={`flex-1 py-2 text-center font-semibold cursor-pointer ${
            activeTab === "reels" ? "border-b-2 border-black" : "text-gray-500"
          }`}
          onClick={() => setActiveTab("reels")}
        >
          Your Reels
        </button>
      </div>
      {activeTab === "posts" ? <PostGrid post={myPost} loading={isFetching} handlePostCommentVis={handlePostCommentVis}/> : <ReelGrid handleReelCommentVis={handlePostCommentVis} reels={myReels} loading={isLoading}/>}
      {showPostModal && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <button
            className="text-4xl cursor-pointer fixed top-6 right-6 text-white z-50"
            onClick={() => setShowPostModal(false)}
          >
            <IoIosCloseCircle />
          </button>
          <div className="flex w-[800px] h-[500px] bg-white rounded-2xl overflow-hidden shadow-lg">
            <div className="w-1/2 border-r flex items-center justify-center bg-gray-100">
              {postFile ? (
                <img
                  src={postFile}
                  alt="preview"
                  className="w-full h-full object-cover"
                />
              ) : (
                <label className="cursor-pointer text-6xl text-gray-400 flex flex-col items-center justify-center gap-2">
                  <AiOutlinePlus />
                  <span>Add Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handlePostFileChange(e,"post")}
                  />
                </label>
              )}
            </div>
            <div className="w-1/2 flex flex-col justify-between p-4">
              <textarea
                placeholder="Write a description..."
                value={postDesc}
                onChange={(e) => setPostDesc(e.target.value)}
                className="w-full h-full border border-gray text-black rounded-md p-2 resize-none outline-none"
              />
              <button
                className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-md self-end cursor-pointer"
                disabled={isPosting}
                onClick={handleUploadPost}
              >
               {isPosting?<ClipLoader/>:"upload"}
              </button>
            </div>
          </div>
        </div>
      )}
      {showReelModal && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <button
            className="text-4xl cursor-pointer fixed top-6 right-6 text-white z-50"
            onClick={() => setShowReelModal(false)}
          >
            <IoIosCloseCircle />
          </button>
          <div className="flex w-[800px] h-[500px] bg-white rounded-2xl overflow-hidden shadow-lg">
            <div className="w-1/2 border-r flex items-center justify-center bg-gray-100">
              {reelFile ? (
                <video
                  src={reelFile}
                  controls
                  className="w-full h-full object-cover"
                />
              ) : (
                <label className="cursor-pointer text-6xl text-gray-400 flex flex-col items-center justify-center gap-2">
                  <AiOutlinePlus />
                  <span>Add Video</span>
                  <input
                    type="file"
                    accept="video/*"
                    className="hidden"
                    onChange={(e) => handleVideoFileChange(e,"reels")}
                  />
                </label>
              )}
            </div>
            <div className="w-1/2 flex flex-col justify-between p-4">
              <textarea
                placeholder="Write a description..."
                value={reelDesc}
                onChange={(e) => setReelDesc(e.target.value)}
                className="w-full h-full border border-gray text-black rounded-md p-2 resize-none outline-none"
              />
              <button
              disabled={isReesing}
                className="mt-2 bg-blue-500 text-white px-4 py-2 rounded-md self-end cursor-pointer"
                onClick={handleReelUpload}
              >
               {isReesing?<ClipLoader/>:"upload"}
              </button>
            </div>
          </div>
        </div>
      )}
      {postCommentVis&&<Comment userId={user?.id||null} id={postCommentVis} handlePostCommentVis={handlePostCommentVis} type={type}/>}
    </div>
  );
};

export default Profile;
