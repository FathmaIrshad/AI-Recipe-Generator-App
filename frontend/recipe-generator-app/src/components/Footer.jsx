import {useState} from 'react';
import {Link} from 'react-router-dom'
import { GoHomeFill } from "react-icons/go";
import { FaRegBookmark } from "react-icons/fa6";

const Footer = ({savedList=[]}) => {
  
  return (
    <div className="fixed z-20 bottom-0 left-0 right-0 bg-white flex justify-around items-center grey-text p-1 pb-0 text-sm">
        <Link to="/" className="focus:text-[#C85A32] flex flex-col justify-center items-center"
        state={{ openSaved: false }}
        >
          <GoHomeFill size={20}/>Home
        </Link>
        
        <Link 
        // to="/?activeCategory=saved" 
        to="/"
        className="focus:text-[#C85A32] flex flex-col justify-center items-center"
        state={{ openSaved: true }}
        >
          <FaRegBookmark size={18} />
          <p className='flex text-sm'>Saved <span>({savedList.length})</span></p>
        </Link>
    </div>
  )
}

export default Footer