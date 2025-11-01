import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Contributor from './pages/Contributor'
import Loyalty from './pages/Loyalty'
import Admin from './pages/Admin'
import EcoImpact from './pages/EcoImpact'

export default function App(){
  return (
    <div className="min-h-screen bg-eco-gradient text-gray-800">
      <Navbar />
      <main className="max-w-7xl mx-auto p-6">
        <Routes>
          <Route path="/" element={<Navigate to="/contributor" replace/>} />
          <Route path="/contributor" element={<Contributor/>} />
          <Route path="/loyalty" element={<Loyalty/>} />
          <Route path="/admin" element={<Admin/>} />
          <Route path="/eco" element={<EcoImpact/>} />
        </Routes>
      </main>
    </div>
  )
}
