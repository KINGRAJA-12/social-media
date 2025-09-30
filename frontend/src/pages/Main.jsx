import React from 'react';
import Stories from '../components/Stories';
import Postes from './Postes';

const Main = () => {
  return (
    <div className="flex flex-col w-full h-[100vh] max-w-3xl mx-auto">
      <div className="w-full">
        <Stories />
      </div>
      <div className="w-full flex-1 overflow-y-auto">
        <Postes />
      </div>

    </div>
  );
};

export default Main;
