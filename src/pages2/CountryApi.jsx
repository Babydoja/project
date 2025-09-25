import React, { useEffect, useState } from 'react'


export default function CountryApi() {
    const [countires, setCountires] = useState([])
    const [search, setSearch] = useState('')
    const [sortOrder, setSortOrder] = useState('default')

    const [selectedCountry, setSelectedCountry] = useState(null)
    const [currentPage, setCurrentPage] = useState(1)
    const itemsPerPage = 10 
   

    useEffect(() => {
      fetch('https://restcountries.com/v3.1/all?fields=name,capital,currencies,population,region,languages,flags')
      .then((res)=>res.json())
      .then((data)=>{
        setCountires(data)
        console.log(data);
        
      })
      .catch((error)=>{
        console.log(error);
      })

    }, [])

  const filteredCountries = countires.filter((country)=>{
    const filterName = country.name.common.toLowerCase().includes(search.toLowerCase())
    const filterRegion = country.region.toLowerCase().includes(search.toLowerCase())

    return filterName  || filterRegion
  })

  filteredCountries.sort((a,b)=>{
      if(sortOrder == 'asc'){
        return a.population - b.population
      }else if (sortOrder == 'desc') {
        return b.population - a.population
      }else{
        return 0
      }
  })



  const lastPage = currentPage * itemsPerPage
  const firstpage = lastPage - itemsPerPage
  const currentCountries = filteredCountries.slice(firstpage , lastPage)
  const totalpage = filteredCountries.length  / itemsPerPage

  return (
    <div>
        
        <h1>Total Country : {countires.length}</h1>

        <select onChange={(e)=>setSortOrder(e.target.value)} value={sortOrder} name="" id="" className='m-auto border border-purple-500 rounded-3xl w-[30%] p-5'>
          <option value="default">Default</option>
          <option value="asc">Sort in Ascending Order</option>
          <option value="desc">Sort in descending Order</option>
        </select>

       
        <div className='flex justify-center my-6'>
            <input type="text" onChange={(e)=>setSearch(e.target.value)} value={search} placeholder='search country by name or region...' className='m-auto border border-purple-500 rounded-3xl w-[30%] p-5' />
        </div>
     
       <div className='flex flex-wrap justify-center gap-7'>
             {
              currentCountries.map((country)=>(
                  <div className='w-[32%] shadow bg-white' onClick={()=>setSelectedCountry(country)}>
                      <img src={country.flags.png} alt="" className='w-[100%]'/>
                      <div className=''>
                          <p>Country Name: {country.name.common}</p>
                          <p>Country Region : {country.region}</p>
                          <p>Country Capital : {country.capital}</p>
                          <p>Country Language : {Object.values(country.languages).map(l=>l.jam)}</p>
                          <p>Country Population : {country.population.toLocaleString()}</p>
                          {/* <p>Country currencies : {country.currencies.JMD.symbol}</p>\ */}
                          <p>Country currencies : {Object.values(country.currencies).map(idris=>idris.symbol)}</p>
                      </div>

                  </div>
              ))
        }

       </div>


      <div className='my-10 flex gap-5 justify-center items-center'>
        <button onClick={()=>setCurrentPage((prev)=>prev > 1 ? prev -1 : prev)}  className='bg-purple-600 text-white p-4 rounded'  disabled={currentPage == 1}>Previous</button>
        <p>Page {currentPage} / {totalpage}</p>
        <button  onClick={()=>setCurrentPage((next)=>next < totalpage ? next + 1 : next)} className='bg-purple-500 text-white p-4 rounded' disabled={currentPage == totalpage}>Next</button>
      </div>


      <div>

          {
            selectedCountry && (
              <div className='fixed inset-0 justify-center flex items-center  bg-[#00000073]'>
                 <div className=' shadow bg-white w-[60%]'>
                     <img src={selectedCountry.flags.png} alt="" className='w-[100%]'/>
                    <p>Country Name: {selectedCountry.name.common}</p>
                    <p>Country Region : {selectedCountry.region}</p>
                    <p>Country Capital : {selectedCountry.capital}</p>

                    <button onClick={()=>setSelectedCountry(null)}>Click to close X</button>
                 </div>
              </div>
            )
          }
      </div>
        

    </div>
  )
}
