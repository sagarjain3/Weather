import React from 'react'
import Weather from './component/Weather'
import {ToastContainer} from "react-toastify"

function App() {
  return (
    <div className='app'>
      <Weather/>
      <ToastContainer/>
    </div>
  )
}

export default App
