import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import CreateMyrun from './pages/CreateMyrun.jsx'
import ShowallMyrun from './pages/ShowallMyrun.jsx'
import UpdateMyrun from './pages/UpdateMyrun.jsx'

export default function App() {
  return (
    <div>
        <BrowserRouter>
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/CreateMyrun' element={<CreateMyrun />} />
            <Route path='/ShowallMyrun' element={<ShowallMyrun />} />
            <Route path='/UpdateMyrun' element={<UpdateMyrun />} />
        </Routes>
        </BrowserRouter>
    </div>
  )
}
