import React from 'react'
import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../services/authService'

export default function PrivateRoute({ children }){
  const user = getCurrentUser()
  if(!user) return <Navigate to="/login" replace />
  // optionally enforce college email domain here
  return children
}