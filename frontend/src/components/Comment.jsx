import React, { useEffect, useState } from "react";
import { IoSend } from "react-icons/io5";
import { IoIosCloseCircle } from "react-icons/io";
import { usePost } from "../hooks/usePoth";
import { ClipLoader } from "react-spinners";
import { useReels } from "../hooks/useReels";
import { AiOutlineDelete } from "react-icons/ai";
import { useAuth } from "../hooks/useAuth";
import { AiOutlineLike } from "react-icons/ai";
import { useUser } from "../hooks/useUser";
import { Link } from "react-router-dom";
const Comment = ({userId,id,type,handlePostCommentVis}) => {
  let {user,Img}=useAuth();
  let {getPostInfo,isSingle,addLike,isLiking,post,addCommentToPost,isCommenting,isGettingComments,getPostComments,comments,deletePost,isDeletePost,deleteReels,isDeleteReels}=usePost();
  let {isFetchReels,isReelsLike,addLikeReels,isFetchReelsComment,isAdding,reel,reelsComment,getReels,getReelsComment,addCommentToReels}=useReels();
  let image =Img;
  let [text,setText]=useState('');
    useEffect(()=>{
    if(type=="post"){
      getPostInfo(id);
      getPostComments(id);
    }else{
      getReels(id);
      getReelsComment(id);
    }
    },[])
    let handleSubmitComment=async()=>{
      if(type=="post"){
      await addCommentToPost(id,text);
      }else if(type=="reel"){
        addCommentToReels(id,text);
      }
      setText('');
    }
    let handleDelete=async()=>{
      if(type=="post"){
        await deletePost(id);
      }else if(type=="reel"){
        await deleteReels(id);
      }
      handlePostCommentVis(null,null,"post")
    }
    let handleLike=async()=>{
      if(type=="post"){
        await addLike(id);
      }else if(type=="reel"){
        await addLikeReels(id);

      }
    }
    if(type=="post"){
  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <button className="text-4xl cursor-pointer fixed top-10 right-10 z-50 text-white" onClick={()=>handlePostCommentVis(null,null,"post")}><IoIosCloseCircle/></button>
      {isSingle?<div className="flex items-center justify-center h-40"><ClipLoader size={40} color="#3b82f6" /></div>:
      <div className="flex flex-row w-[800px] h-[500px] bg-white shadow-lg rounded-2xl overflow-hidden z-50">
        <div className="h-full w-1/2 border-r">
          <div className="w-full h-14 flex justify-start items-center gap-2 px-2 border-b">
            <img src={`${post?.userId?.profile?.url}`||image} alt="" className="w-10 h-10 rounded-full" />
            <h1 className="font-semibold">{post?.userId?.name||"unkown"}</h1>
            <button 
            disabled={isLiking}
            onClick={handleLike}
            className={`flex items-center space-x-2 px-3 py-2 rounded-full transition-colors duration-200 ml-45 shadow-sm
              ${ post?.likes?.some(like => like?.id === user?.id)
      ? "bg-white text-red-600 hover:bg-red-200" 
      : "text-gray-600 hover:text-blue-500 hover:bg-blue-100"}`}>
        {isLiking ? (
          <ClipLoader size={18} color="#3b82f6" />) : (<><AiOutlineLike className="w-5 h-5" /><span className="text-sm font-medium">{post?.likes?.length || 0}</span> </>)}</button>
          {userId==post?.userId?.id&&<button
          onClick={handleDelete}
              disabled={isDeletePost}
               className="p-2 hover:bg-red-600 text-red-500 hover:text-white rounded-full shadow-md transition-colors duration-200 flex items-center justify-center"title="Delete">
              {isDeletePost?<ClipLoader/>:<AiOutlineDelete className="w-5 h-5" />}
              </button>}
          </div>
          <img src={post?.postUrl||image} alt="" className="w-full h-[calc(100%-3.5rem)] object-cover" />
          <h2 className="absolute bottom-20 left-4 w-[90%] text-white text-lg md:text-xl font-semibold drop-shadow-lg bg-black/40 px-3 py-1 rounded-lg">
  {post?.describtion || ""}
</h2>

        </div>
        <div className="flex flex-col justify-between items-center h-full w-1/2">
          <div className="w-full flex-1 overflow-y-auto p-3">
           {isGettingComments?<div className="flex items-center justify-center h-40"><ClipLoader size={40} color="#3b82f6" /></div>:comments&&comments.length>0?

           comments.map((item)=>(<Link to={`/user/${item?.user?.id}`} className="flex items-start gap-2 mb-3" key={item?.id}>
              <img src={item?.user?.profile?.url||image} alt="" className="w-10 h-10 rounded-full"/>
              <div>
                <h1 className="text-sm font-bold text-black">{item?.user?.name||"unknown"}</h1>
                <p className="text-sm text-black">{item?.text}</p>
              </div>
            </Link>)):<div className="p-4 my-4 text-center text-gray-500 italic rounded-lg">
  No comments provided
</div>
}
          </div>
          <div className="w-full px-2 py-2 flex gap-2 items-center">
            <input
              type="text"
              placeholder="Type something..."
              value={text}
              className="flex-1 border border-gray-500 text-black rounded-full px-3 py-1 outline-none"
              onChange={e=>setText(e.target.value)}
            />
            <button className="text-xl text-blue-500 cursor-pointer" onClick={handleSubmitComment} disabled={isCommenting}>
              {isCommenting?<ClipLoader/>:<IoSend />}
            </button>
          </div>
        </div>
      </div>}
    </div>
    
  );
}
else{
    return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <button className="text-4xl cursor-pointer fixed top-10 right-10 z-50 text-white" onClick={()=>handlePostCommentVis(null,null,"post")}><IoIosCloseCircle/></button>
      {isFetchReels?<div className="flex items-center justify-center h-40"><ClipLoader size={40} color="#3b82f6" /></div>:
      <div className="flex flex-row w-[800px] h-[500px] bg-white shadow-lg rounded-2xl overflow-hidden z-50">
        <div className="h-full w-1/2 border-r">
          <div className="w-full h-14 flex justify-start items-center gap-2 px-2 border-b">
            <img src={`${reel?.user?.profile?.url}`||image} alt="" className="w-10 h-10 rounded-full" />
            <h1 className="font-semibold">{reel?.user?.name||"unkown"}</h1>
            <button disabled={isReelsLike}
            onClick={handleLike}
            className={`flex items-center space-x-2 px-3 py-2 cursor-pointer rounded-full transition-colors duration-200 ml-45 shadow-sm
    ${reel?.likes?.some(like => like?.id === user?.id) 
      ? "bg-white text-red-600 hover:bg-red-200" 
      : "text-gray-600 hover:text-blue-500 hover:bg-blue-100"}`}>
        {isReelsLike ? (<ClipLoader size={18} color="#3b82f6" />) : ( <><AiOutlineLike className="w-5 h-5" />
      <span className="text-sm font-medium">{reel?.likes?.length || 0}</span> </>)}</button>
      {userId==reel?.user?.id&&<button 
        onClick={handleDelete}
        disabled={isDeleteReels}
        className="p-2 hover:bg-red-600 text-red-500 hover:text-white rounded-full shadow-md transition-colors duration-200 flex items-center justify-center"title="Delete">
        {isDeleteReels?<ClipLoader/>:<AiOutlineDelete className="w-5 h-5" />}
        </button>}

          </div>
          <video src={reel?.videoUrl||image} alt="" className="w-full h-[calc(100%-3.5rem)] object-cover" controls/>
      <h2 className="absolute bottom-20 left-4 w-[90%] text-white text-lg md:text-xl font-semibold drop-shadow-lg bg-gradient-to-r from-black/60 via-black/30 to-transparent px-3 py-1 rounded-lg">
      {reel?.describtion || ""}</h2>
      </div>
        <div className="flex flex-col justify-between items-center h-full w-1/2">
          <div className="w-full flex-1 overflow-y-auto p-3">
           {isFetchReelsComment?<div className="flex items-center justify-center h-40"><ClipLoader size={40} color="#3b82f6" /></div>:reelsComment&&reelsComment.length>0?

           reelsComment.map((item)=>(<Link to={`/user/${item?.user?.id}`} className="flex items-start gap-2 mb-3" key={item?.id}>
              <img src={item?.user?.profile?.url||image} alt="" className="w-10 h-10 rounded-full"/>
              <div>
                <h1 className="text-sm text-black font-bold">{item?.user?.name||"unknown"}</h1>
                <p className="text-sm text-black">{item?.text}</p>
              </div>
            </Link>)):<div className="p-4 my-4 text-center text-gray-500 italic rounded-lg">No comments provided</div>}
          </div>
          <div className="w-full px-2 py-2 flex gap-2 items-center">
            <input
              type="text"
              placeholder="Type something..."
              value={text}
              className="flex-1 border rounded-full px-3 py-1 outline-none border-gray-500 text-black"
              onChange={e=>setText(e.target.value)}
            />
            <button className="text-xl text-blue-500 cursor-pointer" onClick={handleSubmitComment} disabled={isAdding}>
              {isAdding?<ClipLoader/>:<IoSend />}
            </button>
          </div>
        </div>
      </div>}
    </div>
    )
}
};

export default Comment;
