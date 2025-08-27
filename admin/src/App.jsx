
import { Route, Routes, Navigate } from 'react-router-dom'
import Navbar from './components/navbar'
import { ToastContainer } from 'react-toastify'
import Sidebar from './components/sidebar'
import Add from './pages/add'
import List from './pages/list'
import Orders from './pages/orders'
import { useEffect, useState } from 'react'
import Login from './components/login'

export const backendUrl = import.meta.env.VITE_BACKEND_URL
export const currency = '฿'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token')
    ? localStorage.getItem('token')
    : '')
  useEffect(() => {
    localStorage.setItem('token', token)
  }, [token])
  return (
    <div className='bg-[#FAF6EE] min-h-screen'>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnHover
        draggable
      />
      {token === ''
        ? <Login setToken={setToken}></Login>
        : <>
          <Navbar setToken={setToken}></Navbar>
          <hr className='text-gray-300' />
          <div className='flex w-full'>
            <Sidebar></Sidebar>
            <div className='w-[70%] mx-auto ml-[max(5vw,25px)] my-8 text-gray-600 text-base'>
              <Routes>
                <Route path='/admin/add' element={<Add token={token}></Add>}></Route>
                <Route path='/admin/list' element={<List token={token}></List>}></Route>
                <Route path='/admin/orders' element={<Orders token={token}></Orders>}></Route>
              </Routes>
            </div>
          </div>
        </>
      }
    </div>
  )
}

export default App
