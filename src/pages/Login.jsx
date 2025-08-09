import React from 'react'
import { useNavigate } from 'react-router-dom'
import { signInWithGoogle, getCurrentUser } from '../services/authService'

export default function Login(){
  const nav = useNavigate()
  React.useEffect(()=>{ if(getCurrentUser()) nav('/') }, [])
  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-xl font-semibold mb-4">College Login</h2>
      <p className="text-sm text-gray-600 mb-4">Sign in using your college email.</p>
      <div className="space-y-3">
        <button onClick={async ()=>{ await signInWithGoogle(); nav('/') }} className="w-full px-4 py-2 bg-blue-600 text-white rounded">Sign in with Google</button>
      </div>
    </div>
  )
}