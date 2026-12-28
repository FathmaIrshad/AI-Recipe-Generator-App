import React from 'react'

const Ingredients = ({eachIngredient,servingPortion}) => {
    const {name,amount,unit}=eachIngredient
  return (
    <div >
        <label className="leading-relaxed mt-2 flex items-start gap-2 cursor-pointer text-lg font-[500]">
            <input type="checkbox" className="cursor-pointer shrink-0 accent-[#C85A32] rounded w-6 h-6"/>
            <p>
                <span>{amount*servingPortion} </span>
                <span>{unit}   </span>
                <span>{name}</span>
            </p>
        </label>
        
    </div>
  )
}

export default Ingredients