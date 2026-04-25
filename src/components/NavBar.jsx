import React from 'react'
import logo from "../assets/logo.png"
import insta from "../assets/insta.png"
import facebook from "../assets/facebook.png"
// import "../styles/nav-bar.css"

const NavBar = () => {
  return (
    <div>
        <div className="bg-black">
            <nav className="flex justify-between items-center px-5 h-16">
                <div className='flex gap-2 items-center justify-center'>
                <img className='w-8 h-8 rounded-xl' src={logo} alt="not-found"  />
                <h4 className='text-white text-xl'>LOGO</h4>
                </div>
                <div className='flex gap-5'>
                <img className='w-7 h-7' src={insta} alt="not-found" />
                <img className='w-7 h-7' src={facebook} alt="" />
                </div>
            </nav>
        </div>

    </div>
  )
}

export default NavBar