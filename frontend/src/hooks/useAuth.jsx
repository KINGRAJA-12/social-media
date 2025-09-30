import {create} from "zustand"
import {toast} from "react-hot-toast"
import { axiosInstance } from "../config/axiosInstance"
import img from "./../assets/OIP.png"
export const useAuth=create((set,get)=>({
    isLogin:false,
    isRegister:false,
    isFetching:false,
    isLogout:false,
    user:null,
    isUpdate:false,
    Img:img,
    login:async(email,password,navigater)=>{
        try{
            set({isLogin:true});
            if(!email || !password)return toast.error("all field are required")
            let res=await axiosInstance.post("/auth/login",{email,password});
            localStorage.setItem("jwt",res?.data)    
            toast.success("login successfully")
            await get().getProfile();
            navigater("/")
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something went wrong")
            toast.error(err?.response?.data?.message||err?.message||"something went wrong")
        }finally{
            set({isLogin:false})
        }
    },
    register:async(name,email,password)=>{
        try{
            set({isRegister:true})
            if(!name || !email || !password)return toast.error("All fields are required")
            let res=await axiosInstance.post("/auth/register",{email,password,name})
            toast.success("register successfully")
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something went wrong")
            toast.error(err?.response?.data?.message||err?.message||"something went wrong")
        }finally{
            set({isRegister:false})
        }
    },
    logout:async(navigater)=>{
        try{
            set({isLogout:true})
            let res=await axiosInstance.get("/user/logout")
            localStorage.clear()
            navigater("/login")
            set({user:null})
            toast.success("logout successfully")
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something went wrong")
            toast.error(err?.response?.data?.message||err?.message||"logout successfully")
        }finally{
            set({isLogout:false})
        }
    },
    getProfile:async()=>{
        try{
            set({isFetching:true})
            let res=await axiosInstance.get("/user/get-me");
            console.log(res?.data)
            set({user:res?.data})
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something went wrong")
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong")
        }finally{
            set({isFetching:false})
        }
    },
      updateProfile:async(img)=>{
        try{
            set({isUpdate:true})
            if(!img)throw new Error("please select the image")
            let df=new FormData();
            df.append("image",img)
            let res=await axiosInstance.post("/user/upload",df);
            set({user:res?.data})
            toast.success("profile update successfully");
        }catch(err){
            console.log(err?.response?.data?.message||err?.message||"something goes wrong");
            toast.error(err?.response?.data?.message||err?.message||"something goes wrong");
        }finally{
            set({isUpdate:false})
        }
    }

}))