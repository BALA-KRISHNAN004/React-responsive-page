import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
// import './App.css'
import Appbar from './Components/Appbar'
import Mycard from './Components/Mycard'
import Username from './Components/Username'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Appbar/>
      <Mycard/><br></br>
      <Username/>
    </>
  )
}

export default App
