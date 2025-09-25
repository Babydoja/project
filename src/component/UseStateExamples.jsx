import React, { useState } from 'react';

export default function UseStateExamples() {
  // 1. Basic Counter Example
  const [count, setCount] = useState(0);

  // 2. String State Example
  const [name, setName] = useState('');

  // 3. Boolean State Example
  const [isVisible, setIsVisible] = useState(true);

  
  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">
        React useState Hook Examples
      </h1>

      <div className="grid gap-6 md:grid-cols-2">
        
        {/* 1. Counter Example */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">1. Basic Counter</h2>
          <div className="text-center">
            <p className="text-2xl font-bold mb-4 text-blue-600">{count}</p>
            <div className="space-x-2">
              <button 
                onClick={() => setCount(count - 1)}
                className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
              >
                -1
              </button>
              <button 
                onClick={() => setCount(0)}
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
              >
                Reset
              </button>
              <button 
                onClick={() => setCount(count + 1)}
                className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
              >
                +1
              </button>
            </div>
          </div>
        </div>

        {/* 2. String Input Example */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">2. String State</h2>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
            className="w-full p-2 border border-gray-300 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-gray-700">
            Hello, {name || 'stranger'}! 👋
          </p>
        </div>

        {/* 3. Boolean Toggle Example */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4 text-gray-800">3. Boolean Toggle</h2>
          <button
            onClick={() => setIsVisible(!isVisible)}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 mb-3"
          >
            Toggle Visibility
          </button>
          {isVisible && (
            <div className="p-4 bg-yellow-100 border border-yellow-300 rounded">
              <p className="text-yellow-800">🎉 This content is visible!</p>
            </div>
          )}
        </div>

       

       
       
      </div>

     
    </div>
  );
}