"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import Link from "next/link";


export default function Home() {
 const [postData, setPostData] = useState([]);
 return (
  <main className="container mx-auto my-3">
    <h1>โปรแกรม Next.jsกับ mongodb</h1>
    <hr className="my-3" />
    <button className="bg-green-500 p-3 text-white rounded">
      <Link href="/create">Create Post</Link>
    </button>
    <div className="grid grid-cols-3 mt-4 gap-5">
    <div className="shadow-xl my-10 p-10 rounded-xl">
      <h4 className="text-2xl" >Title</h4>
      <img src="https://media.tenor.com/ErB2RhcIXpwAAAA1/blue-archive-tendou-alice.webp"  />
      <p>เรามาเขียนโปรแกรมกันเหอะ</p>
      <div className="mt-5">
        <Link href="/edit" className="bg-blue-500 p-3 text-white bordder py-2 px-3 rounded-md text-lg my-2"
        >
          Edit
        </Link>
        <Link href="/delete" className="bg-red-500 p-3 text-white bordder py-2 px-3 rounded-md text-lg my-2"
        >
          Delete
        </Link>
      </div>
    </div>
    </div>
  </main>
 );
}


