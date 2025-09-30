import { create } from "zustand";
import { axiosInstance } from "../config/axiosInstance";
import toast from "react-hot-toast";

export const useMsg = create((set, get) => ({
  isSending: false,
  isFetchChat:false,
  chat:[],
  sendMsg: async (toId, text) => {
    try {
        if(!toId || !text)throw new Error("required id is missing");
        let res=await axiosInstance.post("/message/add-chat",{receiverid:toId,text});
        toast.success("replayed send successfully");
    } catch (err) {
      console.error(err);
    } finally {
      set({ isSending: false });
    }
  },fetchChat:async(toId)=>{
    try{
        set({isFetchChat:true});
        let res=await axiosInstance.get(`/message/get-all-chat/${toId}`)
        set({chat:res?.data})
    }catch(err){
        console.log(err?.response?.data?.message||err?.message||"something went wrong")
        toast.error(err?.response?.data?.message||err?.message||"something went wrong")
    }finally{
        set({isFetchChat:false})
    }
  }
}));
