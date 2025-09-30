import React, { useEffect } from 'react';
import { Navigate, Routes, Route } from 'react-router-dom';
import { ClipLoader } from 'react-spinners';
import { useAuth } from './hooks/useAuth';
import "./App.css"
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Postes from './pages/Postes';
import Reels from './pages/Reels';
import Profile from './pages/Profile';
import Otherprofile from './pages/Otherprofile';
import Chat from './pages/Chat';
import Followers from './pages/Followers';
import Follwoing from './pages/Follwoing';
import Main from './pages/Main';
import PublicRoutes from './components/PublicRoutes';
import PrivateRoutes from './components/PrivateRoutes';
import { useMode } from './hooks/useMode';
import Assistance from './pages/Assistance';
const App = () => {
  const { user, getProfile, isFetching } = useAuth();
  const { mode, lightModeStyle, darkModeStyle } = useMode();
  useEffect(() => {
    if (localStorage.getItem('jwt')) getProfile();
  }, []);
   const currentStyle = mode ? darkModeStyle : lightModeStyle;

  if (isFetching) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <ClipLoader size={50} />
      </div>
    );
  }

  return (
     <div
      className={`${currentStyle.container} transition-colors duration-500 min-h-screen overflow-scroll`}
      style={{ minWidth: "100vw", minHeight: "100vh" }}
    >
      <Routes>
        <Route path="/login" element={<PublicRoutes><Login /></PublicRoutes>} />
        <Route path="/register" element={<PublicRoutes><Register /></PublicRoutes>} />
        <Route path="/" element={<PrivateRoutes><Home /></PrivateRoutes>}>
          <Route index element={<Main />} />
          <Route path="reels" element={<Reels />} />
          <Route path="profile" element={<Profile />} />
          <Route path="user/:id" element={<Otherprofile />} />
          <Route path="chat/:id" element={<Chat />} />
          <Route path='ai' element={<Assistance/>}/>
          <Route path="followers/:id" element={<Followers />} />
          <Route path="following/:id" element={<Follwoing />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
