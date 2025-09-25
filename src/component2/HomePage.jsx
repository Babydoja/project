import React from 'react'
import { getAuth, signOut } from "firebase/auth";
import { useNavigate } from 'react-router-dom';
// import { auth } from '../db/Config';


export default function HomePage() {
  const navigate = useNavigate()
  const auth = getAuth();
    const LogOutUser = () =>{
      signOut(auth).then(() => {
        alert('Sign-out successful.')
        navigate('/login')
      }).catch((error) => {
        console.log(error);
        
      });
    }
  return (
    <div>
        <h1>Welcome to Homepage</h1>
        <p onClick={LogOutUser}>Log out</p>
    </div>
  )
}
