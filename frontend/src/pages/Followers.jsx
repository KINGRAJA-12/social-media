import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { useUser } from "../hooks/useUser"; 
import { useAuth } from "../hooks/useAuth";
import { useMode } from "../hooks/useMode";
const Followers = () => {
  const { id } = useParams();
  const { follower, getFollowers, isFetchingFollowers } = useUser();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredFollowers, setFilteredFollowers] = useState([]);
  let {Img}=useAuth();
  let {mode}=useMode();
  useEffect(() => {
    if (id) getFollowers(id);
  }, [id]);
  useEffect(() => {
    if (follower) {
      setFilteredFollowers(
        follower.filter((f) =>
          f.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [searchTerm, follower]);

  if (isFetchingFollowers) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <ClipLoader size={50} />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto mt-10 rounded-lg shadow-md overflow-hidden">
      <header className="flex items-center p-4">
        <input
          type="text"
          placeholder="Search followers..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={`flex-grow px-4 py-2 border border-gray-300 ${mode?"text-gray-700":"text-gray-100"} rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
        />
      </header>
      <main className="p-4 max-h-[400px] overflow-y-auto">
        {filteredFollowers.length > 0 ? (
          filteredFollowers.map((f) => (
            <Link
              key={f.id}
              to={`/user/${f?.id}`}
              className={`flex items-center space-x-4 p-2 ${mode?"hover:bg-white hover:text-black":" hover:bg-gray-400"} rounded-lg cursor-pointer transition`}
            >
              <div className="w-12 h-12">
                <img
                  src={
                    f.profile?.url
                      ? f?.profile?.url
                      : Img
                  }
                  alt={f.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <div className="font-medium">{f.name}</div>
            </Link>
          ))
        ) : (
          <div className="text-center text-gray-500 py-10">
            No followers found
          </div>
        )}
      </main>
    </div>
  );
};

export default Followers;
