import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const Product = () => {
    const [product, setProduct] = useState({}) 
    const url = useParams()

    const {id} = url

    useEffect(()=>{
        const fetchPro = async () => {
            const res = await fetch(`https://fakestoreapi.com/products/${id}`) 
            const data = await res.json() 
            setProduct(data) 
        }

        fetchPro()
    }, [])

    console.log(product)
  return (
    <div className='w-full min-h-screen px-5 pt-20 pb-10'> 
        <div className='h-3/6 flex items-center justify-center'>
          <img src={product.image} alt="" className='h-full w-60' />
        </div>
        <div className='flex flex-col gap-3'>
          <h1 className='text-2xl font-bold'>{product.title}</h1>
          <h2 className='text-lg font-bold'>Description</h2>
          <p className='text-md text-gray-600'>{product.description}</p>
          <div className='flex border-1 self-start'>
            <button className='border-1 p-1'>-</button>
            <input type="number" value='0' className='w-10 text-center' /> 
            <button className='border-1 p-1'>+</button>
          </div>
          <div className='flex items-center gap-3'>
            <button className='bg-gray-900 text-white px-3 py-2 rounded-xl border-none'>Buy Now</button>
            <button className='border-1 border-gray-900 px-3 py-2 rounded-xl text-gray-900'>Add to Cart</button>
          </div>
        </div>
    </div>
  )
}

export default Product