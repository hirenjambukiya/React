import React from 'react'
import { Route, Router, Routes } from 'react-router-dom'
import HomePage from './pages/HomePage'
import CollectionPage from './pages/CollectionPage'
import { ToastContainer } from 'react-toastify';

function App() {
  return (
    <div className='w-full min-h-screen text-white bg-gray-900'>
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/collection' element={<CollectionPage />} />
      </Routes>
      <ToastContainer />

    </div>
  )
}

export default App