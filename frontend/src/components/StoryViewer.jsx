import React from "react";

const StoryViewer = ({ story, onClose }) => {
  if (!story) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex justify-center items-center z-50">
      <div className="relative w-full max-w-md p-4">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white text-2xl font-bold z-50"
        >
          ×
        </button>
        {story.type === "image" ? (
          <img
            src={story.storyImg}
            alt="story"
            className="w-full h-auto rounded"
          />
        ) : (
          <video
            src={story.storyVideo}
            controls
            autoPlay
            className="w-full h-auto rounded"
          />
        )}
        <p className="text-white mt-2 text-sm">{story.info}</p>
        <p className="text-gray-400 text-xs mt-1">{story.user?.email}</p>
      </div>
    </div>
  );
};

export default StoryViewer;
