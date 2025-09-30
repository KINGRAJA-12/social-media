import React, { useState, useRef, useEffect } from "react";
import { IoSend } from "react-icons/io5";
import { axiosInstance } from "../config/axiosInstance";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { useUser } from "../hooks/useUser";
import { useAuth } from "../hooks/useAuth";

const Chat = () => {
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");
  const [isFetchChat, setIsFetch] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);
  const { id } = useParams();
  let {user}=useAuth();
  let {Img}=useAuth();
  const { fetchUserById,otherUser,isFetchingUser}=useUser();
  useEffect(() => {
    const fetchChat = async () => {
      try {
        setIsFetch(true);
        const res = await axiosInstance.get(`/message/get-all-chat/${id}`);
        setChat(res?.data || []);
        console.log("chat=", res?.data);
      } catch (err) {
        console.log(
          err?.response?.data?.message || err?.message || "something went wrong"
        );
        toast.error(
          err?.response?.data?.message || err?.message || "something went wrong"
        );
      } finally {
        setIsFetch(false);
      }
    };
    fetchChat();
  }, [id]);
  const sendMessage = async () => {
    if (!input.trim()) return;
    try {
      setIsSending(true);
      const res = await axiosInstance.post("/message/add-chat", {
        receiverid: id,
        text: input,
      });

      setChat((prev) => [...prev, res?.data]);
      setInput("");
    } catch (err) {
      console.log(
        err?.response?.data?.message || err?.message || "something went wrong"
      );
      toast.error(
        err?.response?.data?.message || err?.message || "something went wrong"
      );
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  return (
    <div className="flex flex-col w-full h-full rounded-md">
      <header className="flex items-center justify-between p-4 shadow">
       {isFetchingUser?<ClipLoader/>: <div className="flex items-center gap-2">
          <img
            src={
                otherUser?.user?.profile?.url
                  ? `${otherUser?.user?.profile.url}`
                  :Img
              }
            alt="user"
            className="w-10 h-10 rounded-full"
          />
          <h2 className="font-semibold text-lg">Chat with {otherUser?.user?.name || "Unknown"}</h2>
        </div>}
      </header>
      <section className="flex-1 overflow-y-auto p-4 space-y-2">
        {isFetchChat ? (
          <p className="text-center"><ClipLoader/></p>
        ) : chat.length === 0 ? (
          <p className="text-center text-gray-500">No messages yet</p>
        ) : (
          chat.map((msg, index) => (
            <div
              key={msg.id || index}
              className={`flex ${
                msg.senderId?.id === user?.id ? "justify-end" : "justify-start"
              }`}
            >
              <div
                className={`max-w-xs p-2 rounded-lg ${
                  msg.senderId?.id=== user?.id
                    ? "bg-blue-500 text-white rounded-br-none"
                    : "bg-white text-gray-800 rounded-bl-none shadow"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </section>
      <footer className="flex items-center gap-2 p-3 border-t">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 border border-gray-300 rounded-full px-4 py-2 outline-none focus:ring-1 focus:ring-blue-500"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button
          onClick={sendMessage}
          disabled={isSending}
          className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition cursor-pointer"
        >
          {isSending ? <ClipLoader size={20} color="#fff" /> : <IoSend size={24} />}
        </button>
      </footer>
    </div>
  );
};

export default Chat;
