import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Calculator from './calc'
import Button from './components/num_button/button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Calculator/>
    <Button/>
      
    </>
  )
}

export default App
