import React, { useState } from 'react'
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
import { auth } from '../db/Config';
auth


export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

 const handleSubmit = (e)=>{
    e.preventDefault()
     const auth = getAuth();
      signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          // Signed in 
          const user = userCredential.user;
          alert('User Login')
          navigate('/')
          
          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          alert('User not login')
      });
 }
  return (
    <div className='flex justify-center items-center h-[80vh] text-center'>
        <div>
            <h1>Login Up Page</h1>
            <form action="" onSubmit={handleSubmit}>
                <input type="email" placeholder='Enter your Email'  className='border border-red-400 w-[1000px] p-3 my-2' onChange={(e)=>setEmail(e.target.value)} value={email}/><br />
                <input type="password" placeholder='Enter your password' className='border border-red-400 w-[1000px] p-3 my-2' onChange={(e)=>setPassword(e.target.value)} value={password} /><br />
                <button>Login up</button>
            </form>
            <p>Dont have an account <a href="">Sign up</a></p>
            
        </div>
    </div>
  )
}
