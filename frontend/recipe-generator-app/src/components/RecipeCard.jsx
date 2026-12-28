import {Link} from 'react-router-dom'
import {useState} from 'react'
import { FaRegClock } from "react-icons/fa6";
import { ImStopwatch } from "react-icons/im";
import { dietPrefernce } from '../utils/dietPrefernce';
import { FaRegBookmark } from "react-icons/fa6";
import './RecipeCard.css'

const RecipeCard = ({eachRecipe,onToggleSavedList,savedList,}) => {
    const {id,image,title,diet,prepTimeMins,caloriesPerServing}=eachRecipe
  
    const onClickRecipeSave=()=>{
        onToggleSavedList(eachRecipe)
       
    }
    const checkSavedStatus=savedList.some(eachSaved=>eachSaved.id===id)
    return (
    <div  className='card mb-3 p-0 rounded-t-2xl overflow-hidden'>
        <div className="relative">
            <img src={image} alt={title} className="rounded-t-* m-0 w-full h-56 object-cover" />
            <button onClick={onClickRecipeSave} type="button" className={`absolute top-2 right-2 z-10 rounded-full p-4 text-[30px] text-bold ${checkSavedStatus?'recipe-saved':'recipe-unsaved'}`}><FaRegBookmark /></button>
        </div>
        <Link to={`/recipe-details/${id}`} state={{recipe:eachRecipe}} className="pb-5">
            <div className="p-3">
                <p className="subtitle">{title}</p>
                <p className={dietPrefernce(diet)}>{diet}</p>
                <div className="flex justify-items-start items-center">
                    <p className='grey-text'><FaRegClock />{prepTimeMins}min</p>
                    <p className="grey-text"><ImStopwatch />{caloriesPerServing}kcal</p>
                </div>
            </div>
        </Link>
                     
    </div>
  )
}

export default RecipeCard