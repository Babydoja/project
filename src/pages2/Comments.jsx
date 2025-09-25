import React, { useEffect, useState } from 'react'
import { BounceLoader, ClipLoader } from "react-spinners";

export default function Comments() {
    const [post, setPost] = useState([])
    const [selectedposts , setSelectedPosts] = useState(null)
    const [loading , setLoading] = useState(true)
    
    useEffect(() => {
    setLoading(true)
     fetch('https://jsonplaceholder.typicode.com/posts')
     .then((res)=>(
        res.json()
     ))
     .then((data)=>{
        setPost(data.slice(0,5))
        setLoading(false)
    })
     .catch((error)=>(error))
    }, [])

    const handleSubmit = (id) =>{
         fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        .then((res)=>(
            res.json()
        ))
        .then((data)=>{
            setSelectedPosts(data)
        })
     .catch((error)=>(error))
    }
    
  return (
    <div>
        {
            loading 
            ? (<p className='text-center'><ClipLoader size={50}  color='red'/></p>)
            :(
                 <div>
                {
                    post.map((eachpost)=>(
                        <div>
                            <p>{eachpost.id}</p>
                            <h1 className='text-red-400'>{eachpost.title}</h1>
                            <p className='text-purple-500'>{eachpost.body} <span onClick={()=>handleSubmit(eachpost.id)} className='text-green-600'>see more</span></p>
                        </div>
                    ))
                }
            </div>
            )
        }

        {
            selectedposts && <div className='bg-red-500'>
                <h1>{selectedposts.title}</h1>
                <h1>{selectedposts.body}</h1>
            </div>
        }
        
    </div>
  )
}
