import React, { useState } from "react";

export default function WeatherApi() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const API_KEY = 'db29a1a830b0e0e64a896d6dac127886'; // Replace with your key

    const getWeather = async() =>{
        try {
          setLoading(true)
          const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
          const data = await res.json()
          setWeather(data)
          console.log(data);
          
        } catch (error) {
          console.log(error);
          
        }
        setLoading(false)
    }

  // const getWeather = async () => {
  //   if (!city) return;
  //   setLoading(true);
  //   try {
  //     const res = await fetch(
  //       `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
  //     );
  //     const data = await res.json();
  //     setWeather(data);
  //   } catch (err) {
  //     console.error("Error fetching weather:", err);
  //   }
  //   setLoading(false);
  // };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center p-4">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-gray-700 mb-4">🌤 Weather App</h1>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter city name..."
            className="w-full p-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button
            onClick={getWeather}
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Search
          </button>
        </div>

        {loading && <p className="text-gray-500">Loading...</p>}

        {weather && weather.main && (
          <div className="mt-4">
            <h2 className="text-xl font-semibold">
              {weather.name}, {weather.sys.country}
            </h2>
            <p className="text-4xl font-bold">{weather.main.temp}°C</p>
            <p className="capitalize">{weather.weather[0].description}</p>

            <div className="grid grid-cols-2 gap-4 mt-4 text-sm text-gray-600">
              <div className="bg-gray-100 p-3 rounded-lg shadow">
                <p className="font-semibold">💧 Humidity</p>
                <p>{weather.main.humidity}%</p>
              </div>
              <div className="bg-gray-100 p-3 rounded-lg shadow">
                <p className="font-semibold">💨 Wind</p>
                <p>{weather.wind.speed} m/s</p>
              </div>
            </div>
          </div>
        )}

        {weather && weather.cod === "404" && (
          <p className="text-red-500 mt-4">City not found. Try again.</p>
        )}
      </div>
    </div>
  );
}
