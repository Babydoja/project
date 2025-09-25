import React from 'react'

export default function Amstel() {
  return (
    <div className=' flex justify-between px-[100px] items-center h-[20vh] shadow-2' >
        <div>
            <h1 className='text-[50px]'>List<span className='text-[orangered]'>Race</span></h1>
        </div>
        <div>
            <ul className='flex gap-10'>
                <li className='uppercase hover:text-orange-600 cursor-pointer'>home</li>
                <li className='uppercase hover:text-orange-600 cursor-pointer' >How it works</li>
                <li className='uppercase hover:text-orange-600 cursor-pointer'>Contact</li>
                <li className='uppercase hover:text-orange-600 cursor-pointer'>Blog</li>
                <li className='uppercase hover:text-orange-600 cursor-pointer'>Explore</li>
                <li className='uppercase hover:text-orange-600 cursor-pointer'>Review</li>
            </ul>
        </div>
    </div>
        
  )
}

