import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useUser } from "../hooks/useUser";
import { ClipLoader } from "react-spinners";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useMode } from "../hooks/useMode";

const Search = () => {
  let {Img}=useAuth()
  const [query, setQuery] = useState("");
  const { fetchUser, isFetchUser, alluser } = useUser();
  const [filteredUsers, setFilteredUsers] = useState([]);
  let {mode}=useMode();
  useEffect(() => {
    fetchUser();
  }, []);

  useEffect(() => {
    if (alluser) {
      setFilteredUsers(
        alluser.filter((user) =>
          user.name.toLowerCase().includes(query.toLowerCase())
        )
      );
    }
  }, [query, alluser]);

  if (isFetchUser) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <ClipLoader size={50} />
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto mt-10 rounded-lg shadow-md overflow-hidden">
      <section>
        <header className="flex items-center p-4">
          <input
            type="text"
            placeholder="Search..."
            className={`flex-grow px-4 py-2 border-gray-300 border ${mode?"text-gray-700":"text-gray-500"} rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <i className=" px-4 py-2 rounded-r-lg transition">
            <FaSearch />
          </i>
        </header>
        <main className="p-4 max-h-96 overflow-y-auto">
          {filteredUsers && filteredUsers.length > 0 ? (
            filteredUsers.map((user) => (
              <Link to={`/user/${user?.id}`} key={user.id}>
              <div
                className={`flex items-center space-x-4 p-2 ${mode?"hover:bg-white hover:text-black":" hover:bg-gray-400"} rounded-lg cursor-pointer transition`}
              >
                <div className="w-12 h-12">
                  <img
                    src={
                      user?.profile?.url
                        ? user?.profile?.url
                        : Img
                    }
                    alt="Profile"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
                <div className="font-medium">{user?.name}</div>
              </div>
              </Link>
            ))
          ) : (
            <div className="text-center text-gray-500 italic mt-4">
              No users found
            </div>
          )}
        </main>
      </section>
    </div>
  );
};

export default Search;
