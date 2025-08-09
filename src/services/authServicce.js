// Note: for production use server-side OAuth or a secure OIDC flow.
import { GoogleOAuthProvider, useGoogleLogin } from '@react-oauth/google'

export async function signInWithGoogle(){
  // Frontend-only demo: open Google OAuth, retrieve profile, enforce college domain
  // Recommended: implement backend exchange and issue your own JWT.
  // Here we'll mock:
  const demoUser = { email: 'student1@college.edu', name: 'student1' }
  localStorage.setItem('erp_user', JSON.stringify(demoUser))
  localStorage.setItem('erp_token', 'demo-token')
  return demoUser
}
export async function logout(){ localStorage.removeItem('erp_user'); localStorage.removeItem('erp_token') }
export function getCurrentUser(){ try{ return JSON.parse(localStorage.getItem('erp_user')) }catch{return null} }