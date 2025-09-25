import React, { useEffect, useState } from 'react'

export default function Country() {
    const [countries, setCountries] = useState([])
    const [search, setSearch] = useState('')
    const [sortOrder, setsortOrder] = useState('default')
    const [currentPage, setCurrentPage] = useState(1)
    const itemPerPage = 10
    const [selectCountry, setSelectedCountry] = useState(null)

    useEffect(() => {
      fetch('https://restcountries.com/v3.1/all?fields=name,capital,currencies,region,languages,population,flags')
      .then((res)=>(res.json()))
      .then((data)=>{
        setCountries(data)
        console.log(data);
      })
      .catch((error)=>{
        console.log(error);
      })
    }, [])
    
    const filteredCountries =countries.filter((country)=>{
       const searchNAME = country.name.common.toLowerCase().includes(search.toLowerCase())
       const regionName = country.region.toLowerCase().includes(search.toLowerCase())

       return searchNAME || regionName
    })

      filteredCountries.sort((a,b)=>{
        if (sortOrder == 'asc') {
            return a.population - b.population
        } else if (sortOrder == 'desc') {
            return b.population - a.population
        } else if (sortOrder == 'az') {
          return a.common.namr.localCompare(b.title())
        } {
            
        }
    })
  // ]

    const indexOfLastItem = currentPage * itemPerPage;
    const indexOfFirstItem = indexOfLastItem - itemPerPage;
    const currentCountries = filteredCountries.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredCountries.length / itemPerPage);

  return (
    <div>
        <h1 className='text-center mt-8'>Country Information</h1>

        <div>   
          <p>Sort in order of Asceding or desecding order</p>
          <div className='flex justify-end'>
               <select  className="border border-purple-500 p-4 w-[30%] rounded" id="" onChange={(e)=>setsortOrder(e.target.value)} value={sortOrder}>
                  <option value="default">default</option>
                  <option value="asc">asc</option>
                  <option value="desc">desc</option>
                  <option value="az">desc</option>
              </select>
          </div>

           <p>Length:{countries.length}</p>

          <div className='flex justify-center my-6'>
            <input type="text" onChange={(e)=>setSearch(e.target.value)} value={search} placeholder='search country by name or region...' className='m-auto border border-purple-500 rounded-3xl w-[30%] p-5' />
          </div>
           <div className='flex justify-center flex-wrap  gap-4'>
              {
                currentCountries.map((country)=>(
                    <div className='w-[32%] shadow' onClick={()=>setSelectedCountry(country)}>
                       
                        <img src={country.flags.png} alt="flags" className='w-[100%]'/>
                        <div>
                          <p>Country Name :{country.name.common}</p>
                          <p>Country Region :{country.region}</p>
                          <p>Country Population {country.population}</p>
                          <p>Country Language {country.languages && Object.values(country.languages)}</p>
                          <p>Country Curriencies Name {country.currencies && Object.values(country.currencies).map(c=>c.name)}</p>
                          <p>Country Curriencies Symbol {country.currencies && Object.values(country.currencies).map(c=>c.symbol)}</p>
                        </div>
                    </div>
                ))
            }
           </div>

        </div>

        <div className='flex justify-center items-center gap-5 my-5'>
          <button onClick={()=>setCurrentPage((prev)=>prev > 1 ? prev - 1 : prev)} className='bg-purple-500 p-4 rounded' disabled={currentPage == 1}>Prev</button>
          <p>Page {currentPage} / {totalPages}</p>
          <button onClick={()=>setCurrentPage((next)=>next < totalPages ? next + 1 : next)} className='bg-purple-600 p-4 rounded' disabled={currentPage == totalPages}>Next</button>
       </div>


       <div>
            {
              selectCountry && (
                  <div className='fixed inset-0 flex items-center justify-center bg-[#0000005a] '>
                     <div className='bg-white dark:bg-gray-800  rounded-lg shadow w-full max-w-md'>
                       <button onClick={()=>setSelectedCountry(null)} className='text-5xl'>X</button>
                         <img src={selectCountry.flags.png} alt="flags" className='w-[100%]'/>
                          <div className='p-6'>
                            <p>Country Name :{selectCountry.name.common}</p>
                            <p>Country Region :{selectCountry.region}</p>
                            <p>Country Population {selectCountry.population}</p>
                          </div>
                     </div>
                  </div>
              )
            }
       </div>


    </div>
  )
}

                        