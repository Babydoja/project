import React, { useEffect, useState } from 'react'
import HomePage from '../component2/HomePage'


export default function LandingPage() {
  const [count, setCount] = useState(0)
  useEffect(() => {
    console.log('COUNT CCHNAGED');
    
  }, [count])
  

  return (
    <div>
        <HomePage/>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  )
}


// Explanation for students:

// useEffect runs after the component renders.

// The [] means run only once (like "on page load").

// Good for initial setup, fetching data, or showing alerts.
