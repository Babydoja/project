import React, { useState } from 'react'

export default function Navbar() {
  return (
    <div className='flex justify-between shadow px-24 h-[10vh] items-center w-full'>
        <div>
            <h1 className='text-4xl font-bold'>List<span className='text-orange-700'>Race</span></h1>
        </div>
        <div>
            <ul className='md:flex hidden gap-8 items-center'>
                <li><a href="">HOME</a></li>
                <li><a href="">HOW IT WORKS</a></li>
                <li><a href="">EXPLORE</a></li>
                <li><a href="">REVIEW</a></li>
                <li><a href="">BLOG</a></li>
                <li><a href="">CONTACT</a></li>
            </ul>
        </div>
        <div className='md:hidden block'>
            <i className='pi pi-align-justify text-2xl'/>
            
            
        </div>
    </div>
  )
}
