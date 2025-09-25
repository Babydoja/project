import React, { useEffect, useState } from 'react'

export default function Weather() {
    const [weather, setWeather] = useState(null)
    const API_KEY = 'db29a1a830b0e0e64a896d6dac127886'
    const [city, setcity] = useState('')


    const handleSubmit = async() =>{
        try {
            const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
            const data = await res.json()
            setWeather(data)
            console.log(data);
        } catch (error) {
            console.log('Error ' , error);
        }
    }
    
  return (
    <div>
        <h1>Weather App</h1>

        <div>
            <input type="text" placeholder='Enter your ' onChange={(e)=>setcity(e.target.value)} value={city} />

            <button onClick={handleSubmit}>search</button>
        </div>
        <div>
           {
                weather && weather.main && (
                    <div>
                        <h1>{weather.name}</h1>
                        <h1>{weather.main.temp}</h1>
                    </div>
                )
           }
        </div>
    </div>
  )
}
