import React, { useState, useEffect } from "react";
import { AiOutlinePlus } from "react-icons/ai";
import { IoIosAddCircle, IoIosCloseCircle, IoIosTrash } from "react-icons/io";
import { ClipLoader } from "react-spinners";
import useStory from "../hooks/useStory";
import { useAuth } from "../hooks/useAuth";
import { IoSend } from "react-icons/io5";
import { useMsg } from "../hooks/useMsg";

const StoryViewer = ({ stories, startIndex = 0, onClose }) => {
  const [currentIndex, setCurrentIndex] = useState(startIndex);
  const [progress, setProgress] = useState(0);
  let [input,setInput]=useState('');
  let {isDeleteStory,deleteStory}=useStory();
  let {user}=useAuth()
  let {isSending,sendMsg}=useMsg();
  let sendMessage = async (storyId) => {
    console.log(storyId)
    console.log(input)
  if (!storyId || !input) return;
  await sendMsg(storyId, `STATUS REPLY:\n${input}`);
  setInput('');
};

  useEffect(() => {
    setProgress(0);
    const duration = 10000; 
    const interval = 100;
    let elapsed = 0;

    const timer = setInterval(() => {
      elapsed += interval;
      setProgress((elapsed / duration) * 100);

      if (elapsed >= duration) {
        clearInterval(timer);
        handleNext();
      }
    }, interval);

    return () => clearInterval(timer);
  }, [currentIndex]);

  const handleNext = () => {
    if (currentIndex < stories.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onClose();
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };
  let handleDelete=async(storyId)=>{
    await deleteStory(storyId);
  }

  const story = stories[currentIndex];
  if (!story) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex flex-col justify-center items-center z-50">
      <div className="relative w-full max-w-md p-4">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-2xl font-bold z-50 cursor-pointer"
        >
          ×
        </button>
        <div className="absolute top-0 left-0 right-0 flex space-x-1 p-2">
          {stories.map((_, idx) => (
            <div key={idx} className="flex-1 h-1 bg-gray-600 rounded">
              <div
                className={`h-full ${idx <= currentIndex ? "bg-white" : "bg-gray-600"}`}
                style={{
                  width:
                    idx === currentIndex ? `${progress}%` : idx < currentIndex ? "100%" : "0%",
                  transition: "width 0.1s linear",
                }}
              />
            </div>
          ))}
        </div>
         {user?.id===story?.user?.id&&<button className="absolute cursor-pointer top-4 right-10 text-red-500 text-2xl font-bold z-50" onClick={()=>handleDelete(story?.id)}>
                   {isDeleteStory?<ClipLoader/>:<IoIosTrash/>}
          </button>}
        <img src={story.storyImg} alt={story.user.name} className="w-full h-auto rounded" />

        <p className="text-white mt-2 text-sm">{story.info}</p>
        <div
          className="absolute inset-y-0 left-0 w-1/3 cursor-pointer"
          onClick={handlePrev}
        />
        <div
          className="absolute inset-y-0 right-0 w-1/3 cursor-pointer"
          onClick={handleNext}
        />
      </div>
         {story?.user?.id!==user?.id&&<footer className="flex z-200 items-center gap-2 p-3">
        <input
          type="text"
          placeholder="Type a message..."
          className="flex-1 border text-white bg-black bg-opacity-30 border-white rounded-full px-4 py-2 outline-none focus:ring-1 focus:ring-blue-500"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={()=>sendMessage(story?.user?.id)}
          disabled={isSending}
          className="bg-blue-500 text-white p-2 rounded-full cursor-pointer hover:bg-blue-600 transition"
        >
          {isSending ? <ClipLoader size={20} color="#fff" /> : <IoSend size={24} />}
        </button>
      </footer>}
    </div>
  );
};
const Stories = () => {
  const [viewerStories, setViewerStories] = useState(null);
  const [desc, setStoryDesc] = useState("");
  const [img, setImg] = useState(null);
  const [file, setStoryFile] = useState(null);
  const [storyUploadModal, setStoryUploadModal] = useState(false);
  let {user}=useAuth();
  const {
    storyData,
    isFetchingStory,
    isUploadStory,
    fetchStories,
    uploadStory,
    deleteStory,
    fetchUserStories,
    userStories,
    isFetchUserStory
  } = useStory();

  useEffect(() => {
    fetchStories();
  }, []);

  const handleStoryFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImg(file);
    setStoryFile(URL.createObjectURL(file));
  };

  const handleUploadStory = async () => {
    if (!img) return;
    await uploadStory(img, desc);
    setImg(null);
    setStoryFile(null);
    setStoryDesc("");
    setStoryUploadModal(false);
    fetchStories();
  };
  const groupedStories = storyData?.reduce((acc, story) => {
    const userId = story.user.id;
    if (!acc[userId]) acc[userId] = [];
    acc[userId].push(story);
    return acc;
  }, {});

  if (isFetchingStory) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <ClipLoader size={50} />
      </div>
    );
  }
  let handleFetchMyStories=async()=>{
    if(!user)return
    await fetchUserStories(user?.id);
    setViewerStories(userStories);
  }

  return (
    <>
      <div className="flex space-x-4 overflow-x-auto py-4 px-2 shadow-lg scrollbar-hide">
        <div className="flex flex-col items-center flex-shrink-0 cursor-pointer">
          <div className="w-16 h-16 rounded-full border-2 border-blue-500 relative p-1 hover:scale-110 transform transition duration-200">
            <img
              src="https://randomuser.me/api/portraits/men/10.jpg"
              alt="My Story"
              className="w-full h-full rounded-full object-cover"
            />
            <div className="absolute top-1 right-1" onClick={handleFetchMyStories}>
              <button className="px-2 text-xs bg-blue-500 cursor-pointer text-white font-medium rounded-2xl shadow hover:bg-blue-600 transition">
               {isFetchUserStory?<ClipLoader/>:"Your Story"}
              </button>
            </div>

            <button
              className="absolute bottom-0 right-0 text-2xl text-blue-500 cursor-pointer"
              onClick={() => setStoryUploadModal(true)}
            >
              <IoIosAddCircle />
            </button>
          </div>
          <span className="text-xs mt-1 truncate w-16 text-center">Your Story</span>
        </div>
        {groupedStories &&
          Object.values(groupedStories).map((userStories) => {
            const firstStory = userStories[0];
            return (
              <div
                key={firstStory.user.id}
                className="flex flex-col items-center flex-shrink-0 cursor-pointer relative"
                onClick={() => setViewerStories(userStories)}
              >
                <div className="w-16 h-16 rounded-full border-2 border-gradient-to-tr from-pink-500 via-yellow-500 to-purple-500 p-1 hover:scale-110 transform transition duration-200">
                  <img
                    src={firstStory.storyImg}
                    alt={firstStory.user.name}
                    className="w-full h-full rounded-full object-cover"
                  />
                </div>
                <span className="text-xs mt-1 truncate w-16 text-center">
                  {firstStory.user.name}
                </span>
              </div>
            );
          })}
      </div>
      {storyUploadModal && (
        <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
          <button
            className="text-4xl cursor-pointer fixed top-6 right-6 text-white z-50"
            onClick={() => setStoryUploadModal(false)}
          >
            <IoIosCloseCircle />
          </button>
          <div className="flex w-[800px] h-[500px] bg-white rounded-2xl overflow-hidden shadow-lg">
            <div className="w-1/2 border-r flex items-center justify-center bg-gray-100">
              {file ? (
                <img src={file} alt="preview" className="w-full h-full object-cover" />
              ) : (
                <label className="cursor-pointer text-6xl text-gray-400 flex flex-col items-center justify-center gap-2">
                  <AiOutlinePlus />
                  <span>Add Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleStoryFileChange}
                  />
                </label>
              )}
            </div>
            <div className="w-1/2 flex flex-col justify-between p-4">
              <textarea
                placeholder="Write a description..."
                value={desc}
                onChange={(e) => setStoryDesc(e.target.value)}
                className="w-full h-full border rounded-md p-2 resize-none outline-none"
              />
              <button
                onClick={handleUploadStory}
                className="mt-2 bg-blue-500 text-white px-4 py-2 cursor-pointer rounded-md self-end flex items-center gap-2"
              >
                {isUploadStory ? <ClipLoader size={20} color="white" /> : "Upload"}
              </button>
            </div>
          </div>
        </div>
      )}
      {viewerStories !== null && (
        <StoryViewer
          stories={viewerStories}
          startIndex={0}
          onClose={() => setViewerStories(null)}
        />
      )}
    </>
  );
};

export default Stories;
