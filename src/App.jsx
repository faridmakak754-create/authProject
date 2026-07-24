import React, { Children } from 'react'
import { Route, Routes, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SignupPage from './pages/SignupPage'
import LoginPage from './pages/LoginPage'
import OtpPage from './pages/OtpPage'
import { Toaster } from 'react-hot-toast'
import MoviePage from './pages/MoviePage'
import ProtectedRoutes from './routes/ProtectedRoutes'
import PublicRoutes from './routes/PublicRoutes'
import ProfilePage from './pages/ProfilePage'


const App = () => {
  return (
    <div>
      <Toaster />
      <Routes>
        <Route path='/' element={<HomePage />} />

        <Route path='/signup'
          element={
            <PublicRoutes>
              <SignupPage />
            </PublicRoutes>
          }
        />

        <Route path='/login'
          element={
            <PublicRoutes>
              <LoginPage />
            </PublicRoutes>
          }
        />
        
        <Route path='/signup/verification' element={<OtpPage />} />
        <Route path='/movies' element={
          <ProtectedRoutes>
            <MoviePage />
          </ProtectedRoutes>
        }
        />

        <Route path='/profile' element={
          <ProtectedRoutes>
            <ProfilePage />
          </ProtectedRoutes>
        }
        />
      </Routes>
    </div>

  )
}

export default App