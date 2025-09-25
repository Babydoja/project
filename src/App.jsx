import { useState } from 'react'
import './App.css'
import 'primeicons/primeicons.css';
import LandingPage from './pages2/LandingPage';
import SignUpPage from './pages2/SignUpPage';
import LoginPage from './pages2/LoginPage';
import AboutPage from './pages2/AboutPage';
import Header from './component2/Header';
import Footer from './component2/Footer';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import CounterApp from './pages2/CounterApp';
import Posts from './pages2/Posts';
import Comments from './pages2/Comments';
import WeatherApi from './pages2/WheatherApi';
import Weather from './pages2/Weather';
import Country from './pages2/Country';
import CountryApi from './pages2/CountryApi';

        

function App() {
  

  return (
    <>
      <BrowserRouter>
        <Header/>
          <Routes>
            <Route element={<LandingPage/>}  path='/'/>
            <Route element={<SignUpPage/>}  path='/register'/>
            <Route element={<LoginPage/>}  path='/login'/>
            <Route element={<AboutPage/>}  path='/about'/>
            <Route element={<CounterApp/>}  path='/app'/>
            <Route element={<Posts/>}  path='/post'/>
            <Route element={<Comments/>}  path='/comments'/>
            <Route element={<Weather/>}  path='/api'/>
            <Route element={<CountryApi/>}  path='/country'/>
            
            {/* <SignUpPage/>
            <LoginPage/>
            <AboutPage/> */}
          </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}

export default App
