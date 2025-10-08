import React from 'react'
import Products from './Products'

const Home = () => {
  return (
    <>
    <div className='w-full h-screen  bg-[url(/images/pic1.jpg)] bg-cover'>
        <div className='w-full h-screen flex flex-col justify-center items-center gap-5 bg-black/75'>

            <h1 className='text-white text-6xl font-bold'>Welcome</h1> 
            <p className='text-gray-400 w-70 text-sm'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Soluta necessitatibus praesentium minima veritatis tempora ipsum quisquam aliquid fugiat odit similique maiores commodi, nostrum illo, dignissimos ullam cumque quasi tenetur. Neque!</p>
        </div>
    </div>
    <Products/>
    </>
  )
}

export default Home