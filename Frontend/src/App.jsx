import { useState } from 'react'
import { Routes, Route } from "react-router";
import './App.css'
import Register from './component/pages/Register';
import Profile from './component/pages/profile'
import Login from './component/pages/Login';
import SingleItem from './component/Products/SingleItem';
function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/Profile" element={<Profile />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/product/:id" element={<SingleItem />} />
        <Route path="/product/:id" element={<SingleItem />} />
      </Routes>


    </>
  )
}

export default App
