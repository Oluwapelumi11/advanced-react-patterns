import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import NavBar from './components/NavBar'

function App() {
  var navBarStyle ={
    backgroundColor: 'black',
    color: 'white',
    padding: '10px',
  }
  return (
    <>
      <NavBar style={navBarStyle}>
        <h1>This is a Navbar of my first REACT app</h1>
      </NavBar>
    </>
  )
}

export default App
