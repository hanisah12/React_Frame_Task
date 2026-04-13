import React from 'react'
import logo from "../assets/logo.png"
import insta from "../assets/insta.png"
import facebook from "../assets/facebook.png"
import "../styles/nav-bar.css"

const NavBar = () => {
  return (
    <div>
        <div className='main'>
            <nav className='nav-bar'>
                <div className='boo'>
                <img className='logo' src={logo} alt="not-found"  />
                <h4 className='name'>LOGO</h4>
                </div>
                <div className='foo'>
                <img className='insta' src={insta} alt="not-found" />
                <img className='face' src={facebook} alt="" />
                </div>
            </nav>
        </div>

    </div>
  )
}

export default NavBar