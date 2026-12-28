import { useState } from 'react'
import './App.css'
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import Home from './components/pages/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header />
    <Home />
    <Footer />
    </>
  )
}

export default App
