import { create } from "zustand";
import { axiosInstance } from "../config/axiosInstance";
import toast from "react-hot-toast";

const useStory = create((set) => ({
  storyData: [],
  userStories: [],
  isFetchUserStory:false,
  error: null,
  isFetchingStory:false,
  isUploadStory:false,
  isDeleteStory:false,
  fetchStories: async () => {
    try {
      set({isFetchingStory:true})
      const res = await axiosInstance.get("/story/get-all-stories");
      set({ storyData: res?.data});
      console.log("stories",res?.data)
    } catch (err) {
      console.log(err?.response?.data?.message||err?.message||"something went wrong")
      toast.error(err?.response?.data?.message||err?.message||"something went wrong")
    }finally{
      set({isFetchingStory:false})
    }
  },

  fetchUserStories: async (userId) => {
    try {
      set({isFetchUserStory:true})
      const res = await axiosInstance.get(`/story/get-user-story/${userId}`);
      set({ userStories: res?.data});
      console.log("user stories",res?.data)
    } catch (err) {
      console.log(err?.response?.data?.message||err?.message||"something went wrong")
      toast.error(err?.response?.data?.message||err?.message||"something went wrong")
    }finally{
      set({isFetchUserStory:false})
    }
  },


  uploadStory: async (img,info) => {
    try {
      set({isUploadStory:true})
      if(!img)throw new Error("image is missing");
      let formData = new FormData();
      formData.append("image",img);
      formData.append("info",info||"");
      let res=await axiosInstance.post("/story/upload-story", formData);
      set((state) => ({ storyData: [res?.data, ...state.storyData] }))
      toast.success("story uploaded successfully")
    } catch (err) {
      console.log(err?.response?.data?.message||err?.message||"something went wrong")
      toast.error(err?.response?.data?.message||err?.message||"something went wrong")
    }finally{
      set({isUploadStory:false})
    }
  },
  deleteStory: async (storyId) => {
    try {
      set({isDeleteStory:true})
      if(!storyId)throw new Error("story id is missing");
      let res=await axiosInstance.get(`/story/delete-story/${storyId}`);
      set((state) => ({
        storyData: state.storyData.filter(story => story?.id !== res?.data?.id)}));
        toast.success("Story deleted successfully");

    } catch (err) {
      console.log(err?.response?.data?.message||err?.message||"something went wrong")
      toast.error(err?.response?.data?.message||err?.message||"something went wrong")
    }finally{
      set({isDeleteStory:false})
    }
  }
}));

export default useStory;
