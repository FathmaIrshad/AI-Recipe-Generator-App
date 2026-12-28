import React from 'react'
import {useLocation,useSearchParams} from 'react-router-dom'
import {useState,useEffect} from 'react'
import Navbar from '../../components/Navbar'
import SearchInputBox from '../../components/SearchInputBox'
import recipes from '../../data/recipes'
import RecipeCard from '../../components/RecipeCard'
import Footer from '../../components/Footer'
import useSavedRecipes from '../../utils/useSavedRecipes'

const Home = () => {
  const [searchInput,setSearchInput]=useState("");
  const location=useLocation();
  const {savedList,onhandleToggleSavedList}=useSavedRecipes();
  const [activeCategory,changeActiveCategory]=useState('all')
   
  const categoryRecipes=(activeCategory==='saved meals' ) ?savedList 
  : 
  recipes.filter(eachRecipe=>(activeCategory!=='all')? eachRecipe.category.toLowerCase()===activeCategory.toLowerCase(): eachRecipe)

  const filteredRecipes=categoryRecipes.filter(eachRecipe=>eachRecipe.title.toLowerCase().includes(searchInput.trim().toLowerCase()))
    
  useEffect(()=>{
  location.state?.openSaved?changeActiveCategory('saved meals'):changeActiveCategory('all');     //JSON stores in string
  },[location.state])

  return (
    <div>
      <Navbar />
      <div className="p-5">
        <h1 className="title">What can we cook today?</h1>
        <p className="hidden md:inline ">Search famous classics or discover recipes tailored to your pantry</p>
        <SearchInputBox searchInput={searchInput} setSearchInput={setSearchInput} />
        <ul id="recipe-tabs">
          <li className={`card ${activeCategory==='all'?'active-tab':''}`}><button type="button" onClick={()=>changeActiveCategory('all')} >All</button></li>
          <li className={`card ${activeCategory==='classics'?'active-tab':''}`}><button type="button" onClick={()=>changeActiveCategory('classics')} >Classics</button></li>
          <li className={`card ${activeCategory==='quick meals'?'active-tab':''}`}><button type="button" onClick={()=>changeActiveCategory('quick meals')}>Quick Meals</button></li>
          <li className={`card ${activeCategory==='saved meals'?'active-tab':''}`}><button type="button" onClick={()=>changeActiveCategory('saved meals')} >Saved(Offline)</button></li>
        </ul>

        <ul className="pb-16">
          {filteredRecipes.map((eachRecipe)=>(
            <RecipeCard eachRecipe={eachRecipe} 
            key={eachRecipe.id} 
            savedList={savedList} 
            onToggleSavedList={()=>onhandleToggleSavedList(eachRecipe)}
            />
            )
          )}
        </ul>       
      </div>
      <Footer savedList={savedList}  />
    </div>
  )
}

export default Home