import React, { useState } from "react";

export default function CounterApp() {
  // const [count , setCount] = useState(0)
  const [count, setCount] = useState(0);
  const [name, setname] = useState('Stranger')
  const [message, setMessage] = useState(false)

  const decreaseCounter = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <div className="text-center">
        <h1>CounterApp</h1>

        <div>
          <button
            className="bg-red-300 p-4 mx-5"
            onClick={() => setCount(count + 1)}
          >
            +
          </button>
          <button className="bg-red-400 p-4 mx-5" onClick={() => setCount(0)}>
            Reset
          </button>
          <button className="bg-red-500 p-4 mx-5" onClick={decreaseCounter}>
            -
          </button>
        </div>

        <button className="bg-green-500 px-4 py-3 mt-4">{count}</button>
      </div>

      <div>
        {/* <button onClick={()=>setname('Adeola')}>Click to change the text</button> */}
        <input type="text" placeholder="Enter your name" onChange={(e)=>setname(e.target.value)} value={name} />
        <p>Hi {name}</p>
        <p>Character {name.length}</p>
      </div>

      <div>
         <p onClick={()=>setMessage(!message)}>Click to {message ? 'Hide' : 'Show'} a Message</p>
         {
            message && <p>This messgage can be visible or invisible</p>
         }
      </div>

      {/* Api data loading */}

      
    </div>
  );
}
