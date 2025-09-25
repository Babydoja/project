import React, { useState } from 'react'

export default function SignUppage() {
    const [todo, setTodo] = useState([])
    const [newtodo, setNewTodo] = useState("")
    const [name, setName] = useState("wura")
    const [show, setShow] = useState(true)
    

    const handleSubmit = (e) =>{
        e.preventDefault()
        setTodo([...todo , newtodo])
        setNewTodo("")
    }

    const changeName = () =>{
        setName("Adeola")
    }
    
  return (
    <div>
        {/* <div>
            <h1>Sign up page</h1>
            <form action="">
                <input type="text" placeholder='Enter your username' /><br />
                <input type="email" placeholder='Enter your Email' className='border border-black w-[50%]' /><br />
                <input type="password" placeholder='Enter your password' /><br />
                <input type="password" placeholder='Enter your confirm password' /><br />
            </form>
        </div> */}

        <div className='mt-30'>
            <h1>To Do List</h1>
            <h1>This is {name}</h1>
            <button onClick={changeName}>Click to change the name</button>


            <div>
                <button onClick={() => setShow(!show)}>
                    {show ? "Hide" : "Show"} Message
                </button>
                {show && <p>This message can be hidden or shown!</p>}
            </div>
            <ul>
                {
                    todo.map((eachtodo , index)=>(
                        <div>
                            <li key={index} className='text-red'>{eachtodo}
        
                            </li>
                            
                        </div>
                    ))
                }
            </ul>
           <form action="" onSubmit={handleSubmit}>
                <input type="text" placeholder='Add an Event' className='border border-red-300 w-[1200px]' onChange={(e)=>setNewTodo(e.target.value)} value={newtodo} />
                <button>Add Event</button>
           </form>

        </div>
    </div>
  )
}
