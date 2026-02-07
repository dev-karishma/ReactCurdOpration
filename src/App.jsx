import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import UsersList from "./features/users/UsersList";
import Navbar from './components/Navbar';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import UsersTablePage from './features/users/UsersTablePage';
import UsersFormPage from './features/users/UsersFormPage';
function App() {
  

  return (
    
    <>
 
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<UsersFormPage />} />
        <Route path="/table" element={<UsersTablePage />} />
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
