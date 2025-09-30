import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHome, FaComment, FaSignOutAlt } from "react-icons/fa";
import { MdMovieEdit } from "react-icons/md";
import { useAuth } from '../hooks/useAuth';
import { ClipLoader } from 'react-spinners';
import { useMode } from '../hooks/useMode';
import { BsSun, BsMoon } from "react-icons/bs";
import skr from "../assets/skr.png"
const Sidebar = () => {
  const navigator = useNavigate();
  const { user, Img, isLogout, logout } = useAuth();
  const { mode, changeMode } = useMode();

  const handleLogout = async () => {
    await logout(navigator);
  }

  return (
    <div className={`flex flex-col justify-between items-center h-screen w-full py-6 shadow-2xl transition-colors duration-500`}>
      <div className="mb-6">
        <img 
          src={skr}
          alt="Logo"
          className="w-20 h-20 object-contain rounded-full shadow-md"
        />
      </div>

      <div className="flex flex-col items-center space-y-6">
        <Link to="/" className="text-2xl hover:text-blue-500"><FaHome /></Link>
        <Link to="/reels" className="text-2xl hover:text-blue-500"><MdMovieEdit /></Link>
        <Link to="/ai" className="text-2xl hover:text-blue-500"><FaComment /></Link>
        <Link to="/profile">
          <img 
            src={user?.profile?.url || Img} 
            alt="Profile" 
            className="w-10 h-10 rounded-full object-cover hover:ring-2 hover:ring-blue-500"
          />
        </Link>

        {/* Dark/Light Mode Toggle */}
        <button
          onClick={changeMode}
          className="flex items-center justify-center w-12 h-12 rounded-full shadow-md hover:scale-110 transition-transform duration-300"
        >
          {mode ? <BsSun className="text-yellow-400 text-2xl"/> : <BsMoon className="text-gray-800 text-2xl"/>}
        </button>
      </div>

      <div>
        <button 
          className="text-2xl hover:text-red-500 cursor-pointer"
          onClick={handleLogout}
          disabled={isLogout}
        >
          {isLogout ? <ClipLoader /> : <FaSignOutAlt />}
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
