import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import Products from './pages/Products'
import Product from './pages/Product'
import { Routes, Route } from 'react-router-dom'
import { useEffect } from 'react'

function App() {

  useEffect(()=>{
    const fetchApi = async () =>{
      const result = await fetch('http://localhost:3000/api/v1') 
      const data = await result.json() 
      console.log(data) 
    }

    fetchApi() 
  }, [])

  return (
    <>
      <Header/>
      
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/product/:id' element={<Product/>} />
      </Routes>
    </>
  )
}

export default App
