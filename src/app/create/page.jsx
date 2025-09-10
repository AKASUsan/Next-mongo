"use client";

import { useState } from "react";
import { useRouter, redirect } from "next/navigation";
import Link from "next/link";
import Swal from "sweetalert2";
function CreatePostPage() 
{
const [title, setTitle] = useState("");
const [img, setImg] = useState("");
const [content, setContent] = useState("");
const router = useRouter();
const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !img || !content) {
      Swal.fire({
        icon: "warning",
        title: "Missing fields",
        text: "Please complete all inputs.",
      });
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/api/posts", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, img, content }),
      });

      if (res.ok) {
        Swal.fire({
          icon: "success",
          title: "Post Created!",
          text: "Your post has been successfully added.",
          timer: 2000,
          showConfirmButton: false,
        }).then(() => {
          router.push("/");
        });
      } else {
        throw new Error("Failed to create a post");
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong while creating the post!",
      });
    }
  };


return (
 <div className="containr mx-auto py-10">
    <h3 className="text-3xl font-bold">Create Post</h3>
    <hr className="my-3" />
    <Link href="/" 
    className="bg-gray-500 inline-block text-white border py-2 px-3 rounded my-2">
    Go back
    </Link>
    <form onSubmit={handleSubmit} >
        <input onChange={(e) => setTitle(e.target.value)}
        type="text"
        className="w-[300px] block bg-gray-200 border py-2 px-3 rounded text-lg my-2"
        placeholder="Post Title" 
        />
        <input onChange={(e) => setImg(e.target.value)}
        type="text"
        className="w-[300px] block bg-gray-200 border py-2 px-3 rounded text-lg my-2"
        placeholder="Post img URL"
        />
        <textarea onChange={(e) => setContent(e.target.value)}
        className="w-[300px] block bg-gray-200 border py-2 px-3 rounded text-lg my-2"
        placeholder="Post Content"
        ></textarea>
        <button type="submit" className="bg-blue-500 text-white border py-2 px-3 rounded text-lg my-2">
            Create Post
        </button>
    </form>
 </div>
);
}

export default CreatePostPage;
