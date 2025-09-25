import React, { useState } from 'react'

export default function AboutPage() {
  // const [count, setCount] = useState(0)
  // const [name, setName] = useState('Stranger')
  // const [show, setShow] = useState(false)

  // const [todo, settodo] = useState([])
  // const [tasktodo, settasktodo] = useState('')

  // const handleSubmit = (e) =>{
  //     e.preventDefault()
  //     settodo([...todo , tasktodo])
  //     settasktodo('')
  // }

  // const [anything, setanything] = useState('')
  // const [choice, setchoice] = useState('')
  // const [tab , setTab] = useState('')
  const choice = ['Rock' , 'Paper' , 'Scissors']
  const [playerChoice, setplayerChoice] = useState('')
  const [computerChoice, setComputerChoice] = useState('')
  const [result, setResult] = useState('')
  const [playscore, setPlayScore] = useState(0)
  const [drawScore, setDrawScore] = useState(0)
  const [computerScore, setComputerScore] = useState(0)


  const playGame = (playerchoice) =>{
    setplayerChoice(playerchoice)
    const randomChoice = choice[Math.floor(Math.random()* choice.length)]
    setComputerChoice(randomChoice)

    if (playerchoice == randomChoice) {
      setResult('it is a draw')
      setDrawScore(drawScore+1)
    } 
    else if (playerchoice == "Rock" && randomChoice == 'Scissors'){
       setResult('You win')
       setPlayScore(playscore+1)
    }
    else if (playerchoice == 'Paper' && randomChoice == 'Rock') {
       setResult('You win')
       setPlayScore(playscore+1)
    }
    else if (playerchoice == 'Scissors' && randomChoice == 'Paper') {
      setResult('You win')
      setPlayScore(playscore+1)
    }
    else {
      setResult('You LOSE')
      setComputerScore(computerScore+1)
    }
  }
  return (
    <div>
        {/* // <div className='text-center shadow-sm bg-white my-4 w-[30%] m-auto p-14'>
        //     <h1>A COUNTER App</h1>
        //     <div className='my-4'>
        //       <button className='bg-red-400 p-3 text-white mx-4' onClick={()=>setCount(count-1)}>-</button>
        //       <button className='bg-red-300 p-3 text-white mx-4'onClick={()=>setCount(0)}>Reset</button>
        //       <button className='bg-red-600 p-3 text-white mx-4'onClick={()=>setCount(count+1)}>+</button>

        //     </div>
        //     <button className='bg-blue-300 px-5 py-3 text-white mx-4'>{count}</button>
        // </div> */}
      {/* <button onClick={()=>setName('Adeola')}>Click to change name</button>
      <p>Hi {name}</p> */}
      {/* let try this on a navbar  */}
      {/* <button onClick={()=>setShow(!show)}>{show ? 'Hide' :"Show"} Message</button>
      {
         show&&(<h1>This message can be visible or hidden</h1>)
      } */}

      {/* <input type="text" placeholder='Enter your name'  className='border border-black' onChange={(e)=>setName(e.target.value)} value={name}/>
      <p>Hi {name}</p> */}

      {/* <div>
        <ul>
          {
            todo.map((eachtask)=>(
              <li>{eachtask}</li>
            ))
          }
        </ul>
      </div>
      <form action="" onSubmit={handleSubmit} >
        <input type="text" placeholder='Enter a task' onChange={(e)=>settasktodo(e.target.value)} value={tasktodo}/>
        <button>Add TASk</button>
      </form> */}

      {/* <input type="text" placeholder='Enter anything' className='border border-black' onChange={(e)=>setanything(e.target.value)} value={anything} />
      <p>Character {anything.length}</p> */}

      {/* <select name="" id="" onChange={(e)=>setchoice(e.target.value)} value={choice}>
        <option value="">Enter A choice</option>
        <option value='University of ibadan' >University of ibadan</option>
        <option value='University of osun'>University of osun</option>
        <option value="">University of lagos</option>
      </select>

      <p>You selected {choice}</p> */}

      {/* <div>
      <button onClick={() => setTab("Home")}>Home</button>
      <button onClick={() => setTab("About")}>About</button>
      <button onClick={() => setTab("Contact")}>Contact</button>

      <h1>
        {tab === "Home" ? <p>Welcome to Home page</p> : null}
        {tab === "About" ? <p>This is the About page</p> : null}
        {tab === "Contact" ? <p>Contact us here</p> : null}
      </h1>
    </div> */}

      <div className='text-center my-5'>
        <h1>Rock paper Scissors</h1>
        {
          choice.map((eachchoice)=>{
            return <button onClick={()=>playGame(eachchoice)} className='bg-purple-700 text-white p-3 mx-2'>{eachchoice}</button>
          })
        }
        
      </div>

      {
        playerChoice&&
        <div className='text-center'>
          <p>You chose : {playerChoice}</p>
          <p>Computerchose:{computerChoice}</p>
          <p>Result : {result}</p>
          <p>The draw Score is :{drawScore}</p>
          <p>The Computer Score is :{computerScore}</p>
          <p>The Player Score is :{playscore}</p>
      </div>
      }
     
    </div>
  )
}
