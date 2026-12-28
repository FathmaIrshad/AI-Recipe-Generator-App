import {useParams,Link,useLocation} from 'react-router-dom';
import {useEffect, useState} from 'react'
import { BsBookmarkFill } from "react-icons/bs";
import { FaRegClock } from "react-icons/fa6";
import { ImStopwatch } from "react-icons/im";
import recipes from '../../data/recipes.json'
import { dietPrefernce } from '../../utils/dietPrefernce';
import { MdArrowBackIos } from "react-icons/md";
import { FaMinus } from "react-icons/fa6";
import { FaPlus } from "react-icons/fa";
import Ingredients from '../../components/Ingredients';

const RecipeDetails = () => {
  const {recipeId}=useParams();
  const location=useLocation();
  const [servingPortion,setServing]=useState(1);
  const [savedList,setSavedList]=useState(()=>{
  const stored=localStorage.getItem('saved_recipes')
    if (!stored){
      return []}
    return JSON.parse(stored)
  })
  const [recipeSaved,toggleRecipeSaved]=useState(()=>{
    return savedList.some(eachSaved=>eachSaved.id===recipeId)
  });
  const recentAIRecipes=JSON.parse(sessionStorage.getItem('ai_generated_recipes')) || []
  const matchingRecipe=
    location.state?.recipe ||
    recentAIRecipes?.find(eachRecipe=>eachRecipe.id===recipeId) ||
    recipes.find(eachRecipe=>eachRecipe.id===recipeId) ||
    savedList?.find(eachRecipe=>eachRecipe.id===recipeId);
  
  const onToggleSavedRecipe=(matchingRecipe)=>{
    setSavedList(prevSaved=>{
      const foundRecipe=prevSaved.find(eachSaved=>eachSaved.id===matchingRecipe.id)
      if (foundRecipe)
        {return savedList.filter(eachSaved=>(
        eachSaved.id!==matchingRecipe.id
      ))
    }
      return [...savedList,matchingRecipe]
  })
  toggleRecipeSaved(!recipeSaved)
  }
  const onClickDecrement=()=>{
    if (servingPortion===1) return 
    setServing(prev=>prev-1)
  }
  const onClickIncrement=()=>{
    setServing(prev=>prev+1)
  }

  useEffect(()=>{
    localStorage.setItem('saved_recipes',JSON.stringify(savedList))
  },[savedList])

  if (!matchingRecipe) {
    return <p className="p-6 text-center">Recipe not found.</p>;
  }
  return (
    <div className="w-full">
      <div className="p-3 flex justify-between items-center bg-white mb-5 border-b-2 border-amber-100">
        <Link to="/" className="flex items-center card text-lg p-2 mt-2"><MdArrowBackIos />Back to Recipes</Link>
        <p className="hidden md:inline">Recipe Details</p>
        <button onClick={()=>onToggleSavedRecipe(matchingRecipe)} className={`${recipeSaved?'primary-button':'card text-[#C85A32] p-2 rounded-4xl'} rounded-md flex items-center gap-2 text-lg`}><BsBookmarkFill />Saved Offline</button>
      </div>
      <div className="flec flex-col px-3">
        <div>
          <img className="m-2 rounded-xl object-cover w-full h-[35vh]" src={matchingRecipe.image} alt={matchingRecipe.title} />
          <p className="title pb-0">{matchingRecipe.title}</p>
          <div className="flex items-center ">
            <p className='grey-text orange-tag rounded-3xl m-2'><FaRegClock />{matchingRecipe.prepTimeMins}min</p>
            <p className="grey-text orange-tag rounded-3xl m-2"><ImStopwatch />{matchingRecipe.caloriesPerServing}kcal</p>
            <p className={dietPrefernce(matchingRecipe.diet)}>{matchingRecipe.diet}</p>
          </div>
        </div>
        <div className="card mt-3 p-2">
          <div className="flex justify-between items-center">
            <p className='subtitle'>Ingredients</p>
            <p className="card p-1 m-2 rounded-4xl fit-content flex items-center">
              <button onClick={onClickDecrement} type="button" className="card p-2  rounded-3xl mx-1 cursor-pointer"><FaMinus /></button>
              <p className="text-md font-bold mx-1"><span>{servingPortion} </span>Serving</p>
              <button onClick={onClickIncrement} type="button" className="card p-2 rounded-3xl mx-1 cursor-pointer"><FaPlus /></button>
            </p>
          </div>
          <ul className="pl-5">
            {matchingRecipe.ingredients.map((eachIngredient,index)=>(
              <Ingredients eachIngredient={eachIngredient} key={index} servingPortion={servingPortion}/>
            )
          )}
          </ul>
        </div>
        <div className='card m-2 p-3'>
          <p className="subtitle mx-0 px-1">Step-by-Step Instructions</p>
          <ol className="list-decimal pl-5">
            {matchingRecipe.steps.map((eachStep,index)=>(
              <li key={index} className="leading-relaxed text-lg font-[500]">{eachStep}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

export default RecipeDetails