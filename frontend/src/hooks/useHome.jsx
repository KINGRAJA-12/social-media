import toast from "react-hot-toast";
import { create } from "zustand";
import { axiosInstance } from "../config/axiosInstance";
export const useHome=create((set,get)=>({
    isHomeFetchPost:false,
    homePost:[],
    homeReel:[],
    isHomeFetchReel:false,
    fetchHomePost:async()=>{
        try{
            set({isHomeFetchPost:true})
            let res=await axiosInstance.get("/post/get-all-latest-post");
            console.log(res?.data)
            set({homePost:res?.data});
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isHomeFetchPost:false})
        }
    },
    fetchHomeReel:async()=>{
        try{
            set({isHomeFetchReel:true})
            let res=await axiosInstance.get("/reels/get-all-reels");
            console.log(res?.data)
            set({homeReel:res?.data});
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isHomeFetchReel:false})
        }
    }
}))