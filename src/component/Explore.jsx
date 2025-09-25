import React from 'react'
import img1 from '../assets/e2.jpg'
import img2 from '../assets/e1.jpg'
import img3 from '../assets/e3.jpg'

export default function Explore() {
  const exploreitem = [
    {
      name:"John Doe",
      occupation:"Web Developer",
      Hobbies:"Coding",
      rating:5.7,
      image:img1,
      status:"Open Now"
    },
    {
      name:"John Doe",
      occupation:"Web Developer",
      Hobbies:"Coding",
      rating:4.5,
      image:img2,
      status:"Close Now"
    },
    {
      name:"John Doe",
      occupation:"Web Developer",
      Hobbies:"Coding",
      rating:3.2,
      image:img3,
      status:"Parach Now"
    },
    
  ]

  const getStatus = (status) =>{
    if (status == 'Open Now') return 'text-green-500'
    if (status == 'Close Now') return 'text-red-600' 
    return 'text-blue-500'
  }

  const getRating = (rating) =>{
    if (rating >5.1) return 'bg-red-300'
    if (rating >=4.1) return 'bg-blue-500'
    if (rating >=3.1) return 'bg-green-500'

    return 'bg-orange-500'
  }



  // function getStatus(status) {
  //   if (status == 'Open Now') {
  //     return 'text-green-500'
  //   }else if (status == 'Close Now') {
  //     return 'text-red-500'
  //   }else{
  //     return 'text-blue-500'
  //   }
  // }

  // const status = status == 'Open NOW' ? 'text-green-500' : 'text-red-500' 

  
  return (
    <div className='flex flex-wrap justify-center gap-7 mt-4'>
        {
          exploreitem.map((eachitem)=>(
            <div className='w-[30%] shadow-2xl '>
                <img src={eachitem.image} alt="" className='w-full'/>
                <div className='p-4'>
                  <div className=' flex gap-2 py-5 items-center'>
                    <p className={`${getRating(eachitem.rating)} rounded-[2px] px-3 py-2`} >{eachitem.rating}</p>
                    <h1>{eachitem.name}</h1>
                    <h2>{eachitem.Hobbies}</h2>
                    <p>{eachitem.occupation}</p>
                  </div>
                  <p className={`${getStatus(eachitem.status)}`}>{eachitem.status}</p>
                </div>
            </div>
          ))
        }
    </div>
  )
}
