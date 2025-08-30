
//react related imports
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import React from 'react'
import { Routes, Route } from "react-router-dom"
//pages import 
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import VoteQuestion from './pages/VoteQuestion'
import Voteresult from './pages/Voteresult'
import StartPage from "./pages/StartPage"

function App() {

  return (
    <>

      <Routes>
        <Route path="/Login" element={<Login />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/:id" element={<Home />} />
        <Route path="/VoteQuestion/:id" element={<VoteQuestion />} />
        <Route path="VoteQuestion/:id/Stats" element={<Voteresult />} />
        <Route path="/" element={<StartPage />} />

      </Routes>



    </>
  )
}

export default App
