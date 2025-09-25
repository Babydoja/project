import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getAuth, createUserWithEmailAndPassword, signInWithPopup,GoogleAuthProvider} from "firebase/auth";
import { auth } from '../db/Config';
// import { GoogleAuthProvider } from "firebase/auth";
const provider = new GoogleAuthProvider();



export default function SignUpPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [ismobile, setisMobile] = useState(true)
  const navigate = useNavigate()

  const validateEmail = (email) =>{
    const emailpattern =  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailpattern.test(email)
  }
  const handlesubmit = (e) =>{
      e.preventDefault()
      
      if (!name || !email || !password || !confirmPassword) {
        console.log('All Fields are required');
      }
      if (!validateEmail(email)) {
        console.log('Enter a validate Email');
      }
      if (password.length < 6) {
        console.log('Password must be more than 6 character');
      }
      if (password != confirmPassword) {
        console.log('Password does not match');
      }

      const auth = getAuth();
      createUserWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
          // Signed up 
          const user = userCredential.user;
          // ...
          alert('User register successfully')
          navigate('/login')
          
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          // ..
          alert('Unable to register the user')
        });

        setName('')
        setEmail('')
        setPassword('')
        setConfirmPassword('')
      
      
  }

  const signInWithGoggle = () =>{
      signInWithPopup(auth, provider)
        .then((result) => {
          // This gives you a Google Access Token. You can use it to access the Google API.
          const credential = GoogleAuthProvider.credentialFromResult(result);
          const token = credential.accessToken;
          // The signed-in user info.
          console.log('user sign in');
          navigate('/')
          
          
          const user = result.user;
          // IdP data available using getAdditionalUserInfo(result)
          // ...
        }).catch((error) => {
          // Handle Errors here.
          const errorCode = error.code;
          const errorMessage = error.message;
          // The email of the user's account used.
          const email = error.customData.email;
          // The AuthCredential type that was used.
          const credential = GoogleAuthProvider.credentialFromError(error);
          // ...
        });
  }
  return (
    <div className='flex justify-center items-center h-[80vh] text-center'>
        <div>
            <h1>Sign Up Page</h1>
            <form action="" onSubmit={handlesubmit}>
                <input type="text" placeholder='Enter your Username'  className='border border-red-400 w-[1000px] p-3 my-2' onChange={(e)=>setName(e.target.value)} value={name}/><br />
                <input type="email" placeholder='Enter your Email'  className='border border-red-400 w-[1000px] p-3 my-2' onChange={(e)=>setEmail(e.target.value)} value={email}/><br />
                <input type="password" placeholder='Enter your password' className='border border-red-400 w-[1000px] p-3 my-2' onChange={(e)=>setPassword(e.target.value)} value={password}/><br />
                <input type="password" placeholder='Enter your confirm password'  className='border border-red-400 w-[1000px] p-3 my-2' onChange={(e)=>setConfirmPassword(e.target.value)} value={confirmPassword}/><br />
                <button className='bg-red-400 border border-white p-4'>Sign up</button>
            </form>
            <p>Already has an account <Link to='/login'>Login</Link></p>
            <button onClick={signInWithGoggle}>Sign in with Goggle</button>
        </div>
    </div>
  )
}
