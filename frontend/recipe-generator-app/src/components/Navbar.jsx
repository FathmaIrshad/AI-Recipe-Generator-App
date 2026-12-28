import React from 'react'
import {Link} from 'react-router-dom'
import Logo from '../assets/Logo.jsx'
import { HiSparkles } from "react-icons/hi";

const Navbar = () => {
  return (
    <div className="p-3 flex flex-row justify-between bg-white">
        <Link to="/">
            <Logo size="lg" />
        </Link>
        <Link to="/recipe-generator" className='text-lg md:text-base primary-button rounded-md flex items-center bg-[#C85A32] text-white'>
            <HiSparkles /> AI Recipe Generator
        </Link>
    </div>
  )
}

export default Navbar