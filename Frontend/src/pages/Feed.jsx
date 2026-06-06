import React, { useState , useEffect } from "react";
import axios from "axios";
const Feed = () => {
  const [posts, setPosts] = useState([]);
 
  // here are be the get  the api that i create :
  useEffect(() => {
    axios.get("http://localhost:3000/posts")
      .then((res) => {
        setPosts(res.data.posts)
      })
      .catch((error) => {
        console.error("Failed to fetch posts:", error);
      });
  }, []);

  return (
    <section className="min-h-screen bg-gray-100 py-10 px-5">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">
        Photo Feed
      </h1>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <div
              key={post._id}
              className="bg-white rounded-3xl shadow-xl overflow-hidden hover:scale-105 transition duration-300"
            >
              <img
                src={post.image}
                alt={post.caption}
                className="w-full h-72 object-cover"
              />

              <div className="p-5">
                <p className="text-lg font-semibold text-gray-700">
                  {post.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <h2 className="text-center text-2xl text-gray-500">
          No Posts Available
        </h2>
      )}
    </section>
  );
};

export default Feed;