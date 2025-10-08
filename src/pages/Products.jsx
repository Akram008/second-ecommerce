import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const Products = () => {
  const [products, setProducts] = useState([]) 

  useEffect(()=>{
    const fetchingProducts = async () => {
      const res = await fetch('https://fakestoreapi.com/products') 
      const data = await res.json() 
      setProducts(data)
    }

    fetchingProducts() 
  }, [])

  console.log(products) 
  return (
    <div className='w-full h-screen bg-amber-600 p-5 pt-20 overflow-auto'>
      <h1 className='text-2xl text-center'>Products</h1>
      <div className='w-full flex justify-between flex-wrap'>
        {products.map(product => (
          <Link to={`/product/${product.id}`} key={product.id}>
          <div className='w-30'>
            <img src={product.image} alt="" />
            <p className=''>{product.title}</p>
            <p>{product.price}</p>
          </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Products