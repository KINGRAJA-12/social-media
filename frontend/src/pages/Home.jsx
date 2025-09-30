import React, { useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Stories from '../components/Stories';
import Postes from './Postes';
import Search from '../components/Search';
import Main from './Main';
import Reels from './Reels';
import Profile from './Profile';
import Otherprofile from './Otherprofile';
import Chat from './Chat';
import { Outlet } from 'react-router-dom';
import { useMsg } from '../hooks/useMsg';
import { useAuth } from '../hooks/useAuth';
import SockJS from 'sockjs-client';
import { over } from 'stompjs';
const Home = () => {
  let {user}=useAuth();
  return (
    <div className="w-full h-[100vh] flex flex-row justify-around items-center">
      <div className="grid grid-cols-12 gap-4 h-full w-[100%] px-4">
        <div className="col-span-2">
          <Sidebar />
        </div>
        <div className="col-span-7 space-y-4">
          <Outlet/>
        </div>
        <div className="col-span-3">
          <Search />
        </div>

      </div>
    </div>
  );
};

export default Home;
