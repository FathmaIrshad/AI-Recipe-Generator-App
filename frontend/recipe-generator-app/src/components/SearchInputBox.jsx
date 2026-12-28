import React from 'react'
import { CiSearch } from "react-icons/ci";

const SearchInputBox = ({searchInput,setSearchInput,}) => {
  
  return (
    <div className="card p-3 flex items-center md:shadow-lg">
        <CiSearch /> 
        <input type="text" value={searchInput} onChange={(e)=>{setSearchInput(e.target.value)}}  className="px-1 truncate outline-0" placeholder='Search famous recipes (e.g., Biriyani, Pasta, Butter Chicken Masala..)'/>
    </div>
  )
}

export default SearchInputBox