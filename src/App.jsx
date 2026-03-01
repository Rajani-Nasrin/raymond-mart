import { useState } from 'react'

import './App.css'
import Core from './Component/Core'

 import { ToastContainer } from "react-toastify";
 import "react-toastify/dist/ReactToastify.css";

function App() {


  return (
    <>
 <Core />




<ToastContainer style={{marginTop: "70px"}} position="top-right" autoClose={2000} />
  

    </>
  )
}

export default App
