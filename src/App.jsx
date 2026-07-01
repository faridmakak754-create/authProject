import React, { Children } from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'
import OtpPage from './pages/OtpPage'
import { Toaster } from 'react-hot-toast'
import MoviePage from './pages/MoviePage'
import { useAuthStore } from './stores/authStore'

const ProtectedRoutes =({ children }) =>{
  const { isAuthenticated } =useAuthStore();
  if(!isAuthenticated){
    return <Navigate to={"/login"} replace />
  }
 return children;
}


const App = () => {
  return (
    <div>
      <Toaster />
   <Routes>
      <Route path='/' element={<HomePage />}/>
       <Route path='/signup' element={<SignupPage />}/>
       <Route path='/login' element={<LoginPage />}/>
       <Route path='/signup/verification' element={<OtpPage />}/>


       <Route path='/movies'  element={
        <ProtectedRoutes>
          <MoviePage />
        </ProtectedRoutes>
       }
       />
    </Routes>
    </div>
 
  )
}

export default App