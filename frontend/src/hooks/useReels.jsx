import toast from "react-hot-toast";
import { create } from "zustand";
import { axiosInstance } from "../config/axiosInstance";
export const useReels=create((set,get)=>({
    isFetchReels:false,
    isFetchReelsComment:false,
    isAdding:false,
    reel:null,
    reelsComment:[],
    isReelsLike:false,
    getReels:async(id)=>{
        try{
            set({isFetchReels:true});
            if(!id)throw new Error("id is missing");
            let res=await axiosInstance.get(`/reels/get-reel/${id}`);
            console.log(res?.data);
            set({reel:res?.data});
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isFetchReels:false})
        }
    },
    getReelsComment:async(id)=>{
        try{
            set({isFetchReelsComment:true});
            if(!id)throw new Error("id is missing");
            let res=await axiosInstance.get(`/reels/get-reels-comment/${id}`);
            console.log(res?.data)
            set({reelsComment:res?.data})
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isFetchReelsComment:false});
        }
    },
    addLikeReels: async (id) => {
  try {
    set({ isReelsLike: true });
    if (!id) throw new Error("id is missing");
    let res = await axiosInstance.get(`/user/reels-like/${id}`);

    set((state) => {
      if (!state.reel) return {};

      const hasLiked = state.reel.likes?.some(
        (like) => like.id === res?.data?.id
      );

      return {
        reel: {
          ...state.reel,
          likes: hasLiked
            ? state.reel.likes.filter((like) => like.id !== res.data.id)
            : [...state.reel.likes, res.data],
        },
      };
    });
  } catch (err) {
    console.log(
      err?.response?.data?.message || err?.message || "something goes wrong"
    );
    toast.error(
      err?.response?.data?.message || err?.message || "something goes wrong"
    );
  } finally {
    set({ isReelsLike: false });
  }
},

    addCommentToReels:async(id,text)=>{
        try{
            set({isAdding:false})
            if(!id || !text)throw new Error("reuired data is missing");
            let res=await axiosInstance.post(`/reels/add-comment/${id}`,{text});
            console.log(res?.data)
            set((state)=>({
                reelsComment:[...state.reelsComment,res?.data]
            }))
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isAdding:false})
        }
    }

}))