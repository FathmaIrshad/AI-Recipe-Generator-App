import Navbar from '../../components/Navbar'
import Footer from '../../components/Footer'
import { FaRegClock } from "react-icons/fa6";
import { HiSparkles } from "react-icons/hi";
import SimpleDropdown from '../../components/SimpleDropdown';
import {useState,useEffect} from 'react' 
import { IoMdClose } from "react-icons/io";
import RecipeCard from '../../components/RecipeCard';
import Loading from '../../components/Loading';

const RecipeGenerator = () => { 
  const [maxTime, setMaxTime] = useState("Under 10min");
  const [diet, setDiet] = useState("Any Diet");
  const [mealType, setMealType] = useState("All Meals");
  const [generatedRecipes,setGenerateRecipes]=useState([]);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [ingredient,setIngredient]=useState("")
  const [isLoading,setLoading]=useState(false)
  const [errorMsg, setErrorMsg] = useState("");
  const [savedList,setSavedList]=useState(()=>{
      const stored=localStorage.getItem('saved_recipes')
      return stored?JSON.parse(stored):[]  
    });
  
    const handleGenerateRecipes=async()=>{
      setLoading(true);
     setErrorMsg("");
     setGenerateRecipes([]);
     const API_URL =  import.meta.env.VITE_APP_URL || "https://ai-recipe-generator-app-h6r9.onrender.com";

    try{
      const response=await fetch(`${API_URL}/api/generate-recipes`,
        {
          method:"POST",
          headers:{"Content-type":"application/json"},
          body:JSON.stringify({
            ingredients:selectedIngredients,
            maxTime,
            diet,
            mealType
          })
        });
        const data = await response.json();
        console.log("AI Response:", data);
        if (Array.isArray(data)) {        //checks whether data is actually a JavaScript array (list) and returns true or false
          setGenerateRecipes(data);
          setLoading(false);
          sessionStorage.setItem("ai_generated_recipes",JSON.stringify(data));
        }
    }catch(error){
      console.error("Error fetching recipes: ",error);
      setErrorMsg(`Error (${API_URL}): ${error.message}`);
    }finally {
      setLoading(false); // Guarantees the spinner NEVER gets stuck forever
    }
  }
  const addIngredient=()=>{
    if (ingredient.trim()==="")return
    setSelectedIngredients(prev=>{
      const alreadyExist=selectedIngredients.some(eachIngredient=>eachIngredient.toLowerCase()===ingredient.toLowerCase())      
      return alreadyExist? prev : [...prev,ingredient.trim()]
    })
    setIngredient("")
  }
  const onClickAddIngredients=()=>{
    addIngredient();
  }
  const onPressEnterIngredient=(e)=>{
    if (e.key==='Enter'){
      addIngredient();
    }
    
  }
  const removeIngredient=(itemToRemove)=>{
    setSelectedIngredients((prev) => prev.filter((item) => item !== itemToRemove));
  }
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
      localStorage.setItem('saved_recipes',JSON.stringify(savedList))   //JSON stores in string
     },[savedList])         //[savedList] is in the dependency array, useEffect watches savedList and runs every time a recipe is added or removed.
    
  return (
    <div>
      <Navbar />
      <div className="card m-3 p-2 flex flex-col justify-center items-start">
        <p className="subtitle">What's in your fridge?</p>
        <div className="flex items-center">
          <input value={ingredient} onChange={(e)=>{setIngredient(e.target.value)}} onKeyDown={onPressEnterIngredient} type="text" placeholder="Type an ingredient & press Enter..."  className="card mx-2 p-2"/>
          <button onClick={onClickAddIngredients} type="button" className="grey-text orange-tag rounded-2xl m-0 px-4 py-3">Add</button>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {selectedIngredients.map((eachIngredient) => (
            <span key={eachIngredient} className="ingredient-tab">
              {eachIngredient}
              <button
                type="button"
                onClick={() => removeIngredient(eachIngredient)}
                className="hover:text-[#231F20] cursor-pointer"
              >
                <IoMdClose />
              </button>
            </span>
          ))}
        </div>
        <div className="flex justify-center items-center gap-2 m-2">
          <SimpleDropdown
            value={maxTime}
            onChange={setMaxTime}
            items={["Under 10min","Under 20min", "Under 30min", "Any Time"]}
          />
          <SimpleDropdown
            value={diet}
            onChange={setDiet}
            items={["Any Diet","Vegetarian", "High-Protein", "Vegan"]}
          />
          <SimpleDropdown
            value={mealType}
            onChange={setMealType}
            items={["All","Quick Meal", "Classic"]}
          />
        </div>
        <button onClick={handleGenerateRecipes} type="button" className="flex justify-center items-center m-2 p-3 w-[90%] rounded-xl primary-button">Generate Recipe <HiSparkles className="text-amber-200" /></button>
      </div>
      <div className="p-3">
        {isLoading && <Loading /> }
        {errorMsg && (
          <p className="text-red-600 text-sm bg-red-50 border border-red-200 rounded-xl p-3 my-2">
            {errorMsg}
          </p>
        )}
        {generatedRecipes.length > 0 &&
          <>
            <p className="subtitle">AI Suggested Recipes For You</p>
            {generatedRecipes.length > 0 && (
            <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {generatedRecipes.map((eachRecipe) => (
                <RecipeCard eachRecipe={eachRecipe} key={eachRecipe.id} savedList={savedList} 
                  onToggleSavedList={()=>onhandleToggleSavedList(eachRecipe)} />
              ))}
            </ul>
            )}
          </>
        }
        
      </div>

      <Footer savedList={savedList}  />    
      
    </div>
  )
}

export default RecipeGenerator