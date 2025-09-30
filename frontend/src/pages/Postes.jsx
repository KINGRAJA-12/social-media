import React, { useEffect, useState } from 'react';
import { AiOutlineLike } from "react-icons/ai";
import { FaRegComment } from "react-icons/fa";
import Comment from '../components/Comment';
import { useHome } from '../hooks/useHome';
import { ClipLoader } from 'react-spinners';
import { useAuth } from '../hooks/useAuth';
import { useUser } from '../hooks/useUser';
import { usePost } from '../hooks/usePoth';

const Postes = () => {
  let {fetchHomePost,homePost,isHomeFetchPost}=useHome();
  let [postCommentVis,setPostCommentVis]=useState(null);
  let {addLike,isLiking}=usePost();
  let [type,setType]=useState("post")
  let {user,Img}=useAuth();
  let handleLike=async(id)=>{
    await addLike(id)
  }
   let handlePostCommentVis=(id,post,type)=>{
    setPostCommentVis(id)
    setType(type)
  }
  useEffect(()=>{
    fetchHomePost()
  },[])
    if (isHomeFetchPost) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <ClipLoader size={50} />
      </div>
    );
  }
  return (
    <div className="flex relative flex-col items-center space-y-6 w-full px-2 py-4">
      {homePost&&homePost.length>0?homePost.map(post => (
        <div key={post?.id} className="rounded-lg shadow-md w-full max-w-xl overflow-hidden">
          <div className="flex items-center p-4 space-x-3">
            <img 
              src={post?.userId?.profile?.url
                  ? `${post?.userId?.profile.url}`
                  : Img} 
              alt={post?.userId?.name} 
              className="w-10 h-10 rounded-full object-cover"
            />
            <span className="font-semibold">{post?.userId?.name}</span>
          </div>
          <div>
            <img 
              src={post?.postUrl} 
              alt="Post" 
              className="w-full object-cover"
            />
          </div>
          <div className="px-4 py-2">
            <p className="text-sm">
              <span className="font-semibold">{post?.userId?.name} </span>{post?.describtion}
            </p>
          </div>
          <div className="flex items-center px-4 py-2 space-x-4">
         <button
         disabled={isLiking}
         onClick={() => handleLike(post?.id)}
         className={`flex items-center gap-1 cursor-pointer text-xl ${post?.likes?.some(u => u?.id === user?.id) ? "text-red-500" : ""} hover:text-red-500`}>
          {isLiking ? (<ClipLoader size={16} />) : (<><AiOutlineLike /><span>{post?.likes?.length || 0}</span></>)}</button>
          <button className="text-xl hover:text-blue-500" onClick={()=>handlePostCommentVis(post?.id,post,"post")}>
              <FaRegComment />
            </button>
          </div>
        </div>
      )):<div className="text-center text-gray-500 py-10">
            No post present
          </div>}
      {postCommentVis&&<Comment userId={null} id={postCommentVis} handlePostCommentVis={handlePostCommentVis} type={type}/>}
    </div>
  );
};

export default Postes;
