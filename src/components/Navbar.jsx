import React from 'react'
import { NavLink } from 'react-router-dom'
import Logo from '../assets/logo.png'

const NavItem = ({to, children}) => (
  <NavLink
    to={to}
    className={({isActive}) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-eco-500 text-white' : 'text-gray-700 hover:bg-eco-50'}`}
  >
    {children}
  </NavLink>
)

export default function Navbar(){
  return (
    <header className="bg-white/90 backdrop-blur sticky top-0 z-30 border-b">
      <div className="max-w-7xl mx-auto flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <img src={Logo} alt="logo" className="h-12 w-12 rounded-full object-cover border p-1" />
          <div>
            <div className="text-lg font-semibold text-eco-700">HimVillageePraharī Foundation</div>
            <div className="text-xs text-gray-500">Contributor & Dashboard System</div>
          </div>
        </div>

        <nav className="flex items-center gap-2">
          <NavItem to="/contributor">Contributor</NavItem>
          <NavItem to="/loyalty">Loyalty</NavItem>
          <NavItem to="/admin">Admin</NavItem>
          <NavItem to="/eco">Eco Impact</NavItem>
        </nav>
      </div>
    </header>
  )
}
