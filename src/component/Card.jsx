import React from 'react'

export default function Card() {
  const cardItem = [
    {
      icon:'pi pi-home',
      text1:'Restrutant',
      text2:'150 listings',
    },
    {
      icon:'pi pi-home',
      text1:'Destination',
      text2:'214 listings',
    },
    {
      icon:'pi pi-home',
      text1:'Hotels',
      text2:'185 listings',
    },
    {
      icon:'pi pi-home',
      text1:'Health Care',
      text2:'200 listings',
    },
    {
      icon:'pi pi-home',
      text1:'Automation',
      text2:'120 listings',
    },
  ]
  

  return (
    <div className='flex justify-center items-center gap-16 mt-[-90px]'>
      {
        cardItem.map((eachcard)=>(
          <div className='shadow-sm bg-white text-center w-[15%] p-7'>
            <i className={`${eachcard.icon} text-3xl`} ></i>
            <h2 className='py-2 text-2xl'>{eachcard.text1}</h2>
            <p>{eachcard.text2}</p>
            <button className='border border-red-500'>{eachcard.btn1}</button>
          </div>
        ))
      }
    </div>
  )
}
