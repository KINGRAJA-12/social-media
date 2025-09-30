import React, { useState, useRef, useEffect } from "react";
import { IoSend } from "react-icons/io5";
import { ClipLoader } from "react-spinners";
import { axiosInstance } from "../config/axiosInstance";
import { useAuth } from "../hooks/useAuth";
import toast from "react-hot-toast";

const Assistance = () => {
  const { user } = useAuth();
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setIsLoading(true);
        const res = await axiosInstance.get("/gemini/get-gemini-chat");
        console.log(res?.data)
        setChat(res?.data || []);
      } catch (err) {
        console.error(err?.response?.data?.message || err?.message);
        toast.error(err?.response?.data?.message || err?.message || "Something went wrong");
      } finally {
        setIsLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const prompt = input;
    setChat((prev) => [...prev, { prompt, response: null }]);
    setInput("");
    setIsSending(true);

    try {
      const res = await axiosInstance.post("/gemini/generate-text", { prompt });
      const aiResponse = res.data?.response || "No response from AI";
      setChat((prev) =>
        prev.map((msg, idx) =>
          idx === prev.length - 1 ? { ...msg, response: aiResponse } : msg
        )
      );
    } catch (err) {
      console.error(err?.response?.data?.message || err?.message);
      toast.error(err?.response?.data?.message || err?.message || "Something went wrong");
      setChat((prev) =>
        prev.map((msg, idx) =>
          idx === prev.length - 1
            ? { ...msg, response: "Failed to get AI response" }
            : msg
        )
      );
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-full">
        <ClipLoader size={50} color="#3b82f6" />
      </div>
    );

  return (
    <div className="flex flex-col w-full h-full rounded-md shadow">
      <header className="flex items-center justify-between p-4 shadow">
        <div className="flex items-center gap-2">
          <img
            src="https://cdn-icons-png.flaticon.com/512/4712/4712027.png"
            alt="AI"
            className="w-10 h-10 rounded-full"
          />
          <h2 className="font-semibold text-lg">Chat with AI</h2>
        </div>
      </header>

      <section className="flex-1 overflow-y-auto p-4 space-y-4">
        {chat.length === 0 && (
          <p className="text-center text-gray-400 dark:text-gray-300">No messages yet</p>
        )}

        {chat.map((msg, idx) => (
          <div key={idx} className="flex flex-col space-y-2">
            <div className="flex justify-end">
              <div className="max-w-xs p-3 rounded-lg bg-blue-500 rounded-br-none shadow">
                {msg.prompt}
              </div>
            </div>
            <div className="flex justify-start">
              <div className="max-w-xs p-3 rounded-lg rounded-bl-none shadow">
                {!msg.response && idx === chat.length - 1 && isSending ? (
                  <div className="flex items-center gap-2">
                    <ClipLoader size={20} color="#3b82f6" />
                    <span>Thinking...</span>
                  </div>
                ) : (
                  msg.response
                )}
              </div>
            </div>
          </div>
        ))}

        <div ref={messagesEndRef} />
      </section>

      <footer className="flex items-center gap-2 p-3">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 border rounded-full px-4 py-2 outline-none focus:ring-1 focus:ring-blue-500 dark:bg-gray-700 dark:text-white dark:border-gray-600"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isSending}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          onClick={sendMessage}
          disabled={isSending || !input.trim()}
          className="bg-blue-500 text-white p-2 rounded-full hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSending ? <ClipLoader size={20} color="#fff" /> : <IoSend size={24} />}
        </button>
      </footer>
    </div>
  );
};

export default Assistance;
