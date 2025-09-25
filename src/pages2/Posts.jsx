import React, { useEffect, useState } from "react";
import { data } from "react-router-dom";

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [selectedposts, setSelectedPosts] = useState({});

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts')
    .then((res)=>(res.json()))
    .then((data)=>(
      setPosts(data.slice(0,5))
      
    ))
    .catch((error)=>(error))
    console.log(data);
  }, [])

  const handlesubmit = (id) =>{
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
    .then((res)=>(res.json()))
    .then((data)=>(
      setSelectedPosts(data)
      
    ))
  }
  

  return (
    <div>
      <h1>Posts</h1>
      <div>
        {
          posts.map((post)=>(
            <div key={post.id}>
                <h1>{post.title}</h1>
                <p>{post.body} <span onClick={()=>handlesubmit(post.id)}>see more</span></p>
            </div>
          ))
        }
      </div>

      {
        selectedposts&& (
          <div className="bg-red-300 text-white">
            <h1>{selectedposts.title}</h1>
            <h1>{selectedposts.body}</h1>
        </div>
        )
      }
      
    </div>
  );
}
