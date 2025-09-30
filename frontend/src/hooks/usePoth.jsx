import toast from "react-hot-toast";
import { create } from "zustand";
import { axiosInstance } from "../config/axiosInstance";
export const usePost=create((set,get)=>({
    isPosting:false,
    isReesing:false,
    isFetching:false,
    isLoading:false,
    myPost:[],
    myReels:[],
    post:null,
    isSingle:false,
    isCommenting:false,
    comments:[],
    isGettingComments:false,
    isDeleteReels:false,
    isDeletePost:false,
    isLiking:false,
    addLike: async (id) => {
  try {
    set({ isLiking: true });
    if (!id) throw new Error("id is missing");
    let res = await axiosInstance.get(`/user/like/${id}`);
    set((state) => {
      if (state.post && state.post.id === id) {
        const hasLiked = state.post.likes?.some(
          (like) => like.id === res?.data?.id
        );
        return {
          post: {
            ...state.post,
            likes: hasLiked
              ? state.post.likes.filter((like) => like.id !== res.data.id)
              : [...state.post.likes, res.data],
          },
        };
      }
      return {
        myPost: state.myPost.map((p) =>
          p.id === id
            ? {
                ...p,
                likes: p.likes?.some((like) => like.id === res?.data?.id)
                  ? p.likes.filter((like) => like.id !== res.data.id)
                  : [...p.likes, res.data],
              }
            : p
        ),
      };
    });
  } catch (err) {
    console.log(
      err?.response?.data?.message || err?.message || "something went wrong"
    );
    toast.error(
      err?.response?.data?.message || err?.message || "something went wrong"
    );
  } finally {
    set({ isLiking: false });
  }
},
getAllMyPost:async()=>{
        try{
            set({isFetching:true})
            let res=await axiosInstance.get("/post/get-all-post");
            console.log(res?.data);
            set({myPost:res?.data})
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isFetching:false})
        }
    },
    
    getMyReels:async(id)=>{
        try{
            console.log(id)
            set({isLoading:true})
            if(!id)throw new Error("id is missing");
            let res=await axiosInstance.get(`/reels/get-my-reels`);
            console.log(res?.data);
            set({myReels:res?.data})
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isLoading:false})
        }
    },
    uploadPost:async(img,text)=>{
        try{
            set({isPosting:true})
            if(!img)throw new Error("please select the image");
            let fd=new FormData();
            fd.append("file",img);
            fd.append("text",text||"")
            let res=await axiosInstance.post("/post/upload",fd);
            set((state) => ({ myPost: [res?.data, ...state.myPost] }));
            toast.success("post upload successfully");
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isPosting:false})
        }
    },
    uploadReels:async(video,image,text)=>{
        try{
            set({isReesing:true})
            if(!video)throw new Error("please select the video");
            let df=new FormData();
            df.append("video",video);
            df.append("thumnail",image);
            df.append("text",text);
            let res=await axiosInstance.post("/reels/upload-reel",df)
            set((state)=>({myReels:[res?.data,...state.myReels]}))
            toast.success("reels upload successfully");
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isReesing:false})
        }
    },
    getPostInfo:async(id)=>{
        try{
            set({isSingle:true})
            if(!id)throw new Error("required id is missing");
            let res=await axiosInstance.get(`/post/get-post/${id}`)
            set({post:res?.data})
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isSingle:false})
        }
    },
    addCommentToPost:async(id,text)=>{
        try{
            set({isCommenting:true})
            if(!id || !text)throw new Error("require id is misswing");
            let res=await axiosInstance.post(`/comment/add-comment/${id}`,{text})
            console.log(res?.data)
             set((state) => ({
            comments: [ ...state.comments,res?.data]
        }));
        }catch(err){
            console.log("text:",err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isCommenting:false})
        }
    },
    getPostComments:async(id)=>{
        try{
            set({isGettingComments:true})
            if(!id)throw new Error("require id is misswing");
            let res=await axiosInstance.get(`/comment/get-comments-by-post/${id}`)
            console.log("get comment",res?.data)
            set({comments:res?.data})
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isGettingComments:false})
        }
    },
        deleteReels:async(id)=>{
        try{
            set({isDeleteReels:true});
            if(!id)throw new Error("required id is missing");
            let res=await axiosInstance.get(`/reels/delete-reels/${id}`);
            set((state) => ({
                myReels: state.myReels.filter(reel => reel.id !== id)
            }));
            toast.success(res?.data||"reels delete successfully");
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isDeleteReels:false})
        }
    },
    deletePost:async(id)=>{
        try{
            set({isDeletePost:true});
            if(!id)throw new Error("required id is missing");
            let res=await axiosInstance.get(`/post/delete/${id}`);
            set((state) => ({
                myPost: state.myPost.filter(post => post.id !== id)
            }));
            toast.success(res?.data||"reels delete successfully");
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isDeletePost:false})
        }
    },


}))