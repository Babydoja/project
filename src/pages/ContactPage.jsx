import React, { useState } from 'react'

export default function ContactPage() {
    const [count, setcount] = useState(0)
    const [todo, setTodo] = useState([])
    const [newtodo, setNewTodo] = useState("")
    const [show, setShow] = useState(true)

    const increaseCounter = () =>{
        setcount(count+1)
    }
    const decreaseCounter = () =>{
        setcount(count-1)
    }

    const handlesubmit = (e)=>{
        e.preventDefault()
        setTodo([...todo , newtodo])
        setNewTodo("")
    }
  return (
    <div className='text-center'>
        <div>
        <h1>Welcome to Contact Page</h1>
        <p onClick={()=>setShow(!show)}>{show ? 'Hide' : 'Show'}Message</p>
        {
            show && <p>This message can be shown or hidden</p>
        }
        <button onClick={increaseCounter} className='border border-red-600'>+</button>
        <button className='px-3'>{count}</button>
        <button onClick={decreaseCounter} className='border border-red-600'>-</button>
        </div>

        <div>
            <h1>To Do List</h1>
            <ul>
                {
                    todo.map((eachtodo)=>(
                        <li>{eachtodo}</li>
                    ))
                }
                
            </ul>

            <form action="" onSubmit={handlesubmit}>
                <input type="text" placeholder='Add an event' onChange={(e)=>setNewTodo(e.target.value)} value={newtodo} />
                <button>Add Todo</button>
            </form>
        </div>
    </div>
  )
}
