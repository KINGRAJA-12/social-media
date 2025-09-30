import toast from "react-hot-toast";
import { create } from "zustand";
import { axiosInstance } from "../config/axiosInstance";
export const useUser=create((set,get)=>({
    isFetchingUser:false,
    isFetchingFollowers:false,
    isFetchingFollowing:false,
    isFollow:false,
    isUnfollow:false,
    follower:[],
    isFetchUser:false,
    following:[],
    alluser:[],
    isFetchOtherUser:false,
    otherUser:null,
    isFetchPost:false,
    otherPost:[],
    isFetchOtherReel:false,
    otherReel:[],
    addFollow:async(id)=>{
        try{
            set({isFollow:true})
            if(!id)throw new Error("id is missing");
            let res=await axiosInstance.get(`/user/follow/${id}`);
            toast.success("followed successfully");
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isFollow:false})
        }
    },
    removeFollow:async(id)=>{
         try{
            set({isUnfollow:true})
            if(!id)throw new Error("id is missing");
            let res=await axiosInstance.get(`/user/unfollow/${id}`);
            toast.success("unfollowed successfully");
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isUnfollow:false})
        }       
    },
    getFollowers:async(id)=>{
        try{
            set({isFetchingFollowers:true});
            if(!id)throw new Error("id is missing");
            let res=await axiosInstance.get(`/user/get-follower/${id}`)
            console.log(res?.data)
            set({follower:res?.data});
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isFetchingFollowers:false})
        }
    },
        getFollowing:async(id)=>{
        try{
            set({isFetchingFollowing:true});
            if(!id)throw new Error("id is missing");
            let res=await axiosInstance.get(`/user/get-following/${id}`)
            console.log(res?.data)
            set({following:res?.data});
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isFetchingFollowing:false})
        }
    },
    fetchUser:async()=>{
        try{
            set({isFetchUser:true});
            let res=await axiosInstance.get("/user/get-users");
            console.log(res?.data)
            set({alluser:res?.data});
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");    
        }finally{
            set({isFetchUser:false})
        }
    },
    fetchUserById:async(id)=>{
        try{
            set({isFetchOtherUser:true})
            if(!id)throw new Error("id is required");
            let res=await axiosInstance.get(`/user/view-profile/${id}`);
            console.log("other user",res?.data)
            set({otherUser:res?.data});
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong"); 
        }finally{
            set({isFetchOtherUser:false})
        }
    },
    fetchPostByUser:async(id)=>{
        try{
            set({isFetchPost:true})
            if(!id)throw new Error("id is missing");
            let res=await axiosInstance.get(`/post/get-user-post/${id}`)
            set({otherPost:res?.data})
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong"); 
        }finally{
            set({isFetchPost:false})
        }
    },
    fetchOtherUserReel:async(id)=>{
        try{
            set({isFetchOtherReel:true});
            console.log(id)
            if(!id)throw new Error("id is missing");
            let res=await axiosInstance.get(`/reels/get-user-reels/${id}`);
            set({otherReel:res?.data});
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong"); 
        }finally{
            set({isFetchOtherReel:false})
        }
    }

}))