import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { useUser } from "../hooks/useUser";
import { useAuth } from "../hooks/useAuth";
import { useMode } from "../hooks/useMode";

const Following = () => {
  const { id } = useParams();
  const { following, getFollowing, isFetchingFollowing } = useUser();
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredFollowing, setFilteredFollowing] = useState([]);
  let {Img}=useAuth();
  let {mode}=useMode();
  useEffect(() => {
    if (id) getFollowing(id);
  }, [id]);
  useEffect(() => {
    if (following) {
      setFilteredFollowing(
        following.filter((f) =>
          f.name.toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
    }
  }, [searchTerm, following]);

  if (isFetchingFollowing) {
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
          placeholder="Search following..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="flex-grow px-4 py-2 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </header>
      <main className="p-4 max-h-[400px] overflow-y-auto">
        {filteredFollowing.length > 0 ? (
          filteredFollowing.map((f) => (
            <Link
              key={f.id}
              to={`/user/${f.id}`}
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
            No following users found
          </div>
        )}
      </main>
    </div>
  );
};

export default Following;
