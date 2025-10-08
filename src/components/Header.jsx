import React, { useState } from 'react'
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross2 } from "react-icons/rx";


const Header = () => {
    const [showMenu, setShowMenu] = useState(true)

  return (
    <nav className='fixed top-0 z-99 w-full bg-black/75'>
        <div className='text-white w-full flex justify-between items-center p-5'>
            <h1 className='text-xl'>Logo</h1>
            <button className='text-xl md:text-4xl md:hidden' onClick={()=>setShowMenu(!showMenu)}>
                {showMenu ? <RxCross2/> : <RxHamburgerMenu/>}
            </button>
        </div>
        <ul className={`w-full ${showMenu ? 'block' : "hidden"}`}> 
            <li className='text-center text-white py-3'>Home</li>
            <li  className='text-center text-white py-3'>Products</li>
            <li className='text-center text-white py-3'>About</li>
            <li className='text-center text-white py-3'>Contact</li>
        </ul>
    </nav>
  )
}

export default Header