import {useState,useEffect} from 'react'

const useSavedRecipes = () => {
    const [savedList,setSavedList]=useState(()=>{
        const stored=localStorage.getItem('saved_recipes')
        return stored?JSON.parse(stored):[]  
    });
    const onhandleToggleSavedList=(eachRecipe)=>{
        setSavedList((prevSavedList)=>{
            const alreadyExist= prevSavedList.find(eachsavedItem=>eachsavedItem.id===eachRecipe.id)
            if (alreadyExist){
            return prevSavedList.filter(item=>item.id!==eachRecipe.id)
            }
            return [...prevSavedList,eachRecipe]
        })
    }
    useEffect(()=>{
        localStorage.setItem('saved_recipes',JSON.stringify(savedList)) 
    },[savedList])               //[savedList] is in the dependency array, useEffect watches savedList and runs every time a recipe is added or removed.
       
  return { savedList, onhandleToggleSavedList };
}

export default useSavedRecipes