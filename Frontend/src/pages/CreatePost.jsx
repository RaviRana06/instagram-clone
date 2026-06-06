import React from "react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const CreatePost = () => {
    
    const navigate = useNavigate();


    // here are be the integrate the api for the create post and; 
    const handleSubmit = async (e)=>{
        e.preventDefault()
        const formData = new FormData(e.target);

        axios.post("http://localhost:3000/create-post" , formData)
        .then((res) =>{
            navigate("/feed")
        })
        .catch((err) =>{
            console.log(err)
            alert("Error creating post ")
        })
    }

  return (
    <section className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Create Post
        </h1>

        <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
          <div>
            <label className="block text-gray-600 font-medium mb-2">
              Upload Image
            </label>
            
            <input
              type="file"
              name="image"
              accept="image/*"
              className="w-full border border-gray-300 rounded-xl p-3 cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label className="block text-gray-600 font-medium mb-2">
              Caption
            </label>

            <input
              type="text"
              name="caption"
              placeholder="Enter caption..."
              required
              className="w-full border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 rounded-xl transition duration-300"
          >
            Submit Post
          </button>
        </form>
      </div>
    </section>
  );
};

export default CreatePost;
