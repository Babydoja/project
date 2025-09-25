import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Header() {
  // const [mobile, setmobile] = useState(false)
  const [justify, setjustify] = useState(false)
  return (
    <div className='flex justify-between shadow px-24 h-[10vh] items-center w-full'>
        <div>
            <h1 className='text-4xl font-bold'>List<span className='text-orange-700'>Race</span></h1>
        </div>
        <div>
            <ul className='md:flex hidden gap-8 items-center'>
                <li><Link to='/'>HOME</Link></li>
                <li><Link to='/register'>SIGN UP</Link></li>
                <li><Link to='/login'>LOGIN</Link></li>
                <li><a href="">EXPLORE</a></li>
                <li><a href="">REVIEW</a></li>
                <li><Link to="/about">ABOUT</Link></li>
                <li><a href="">CONTACT</a></li>
                <li><Link to='/app'>Counter App</Link></li>
                <li><Link to='/post'>All posts</Link></li>
                <li><Link to='/comments'>All comments</Link></li>
                <li><Link to='/api'>Weather</Link></li>
                <li><Link to='/country'>Country</Link></li>

            </ul>
        </div>

        <div className='md:hidden' onClick={()=>setjustify(!justify)} >
          {justify ? <i className='pi pi-times'></i> : <i className='pi pi-align-justify'></i>}
        </div>

        {
          justify && (
            <div className=' absolute left-0 top-30 bg-red-300 text-white w-full text-center transition-all duration-300 my-5 '>
                <ul>
                  <li className='border border-white'><Link to='/'>HOME</Link></li>
                  <li><Link to='/register'>SIGN UP</Link></li>
                  <li><Link to='/login'>LOGIN</Link></li>
                  <li><a href="">EXPLORE</a></li>
                  <li><a href="">REVIEW</a></li>
                  <li><Link to="/about">ABOUT</Link></li>
                  <li><a href="">CONTACT</a></li>
                  <li><Link to='/app'>Counter App</Link></li>
                  <li><Link to='/post'>All posts</Link></li>
                </ul>
            </div>
          )
        }

      

    </div>
  )
}
