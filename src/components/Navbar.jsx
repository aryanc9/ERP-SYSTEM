import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { logout, getCurrentUser } from '../services/authService'

export default function Navbar(){
  const user = getCurrentUser()
  const nav = useNavigate()
  const doLogout = async ()=>{ await logout(); nav('/login') }

  return (
    <header className="bg-white shadow p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="font-bold text-xl">College ERP</div>
        <nav className="hidden md:flex gap-2 text-sm text-gray-600">
          <Link to="/">Dashboard</Link>
          <Link to="/elections">Elections</Link>
        </nav>
      </div>
      <div>
        {user ? (
          <div className="flex items-center gap-3">
            <div className="text-sm">{user.name}</div>
            <button onClick={doLogout} className="px-3 py-1 border rounded">Logout</button>
          </div>
        ) : (
          <Link to="/login" className="px-3 py-1 border rounded">Login</Link>
        )}
      </div>
    </header>
  )
}