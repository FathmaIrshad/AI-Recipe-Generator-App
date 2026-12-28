import {BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import RecipeGenerator from './pages/RecipeGenerator/RecipeGenerator'
import RecipeDetails from './pages/RecipeDetails/RecipeDetails'
import Home from './pages/Home/Home'
import recipes from './data/recipes.json'

function App() {

  return (
    <>
      <div>
        <BrowserRouter>
          <Routes>
            <Route path="/" exact element={<Home/>} />
            <Route path="/recipe-details/:recipeId" exact element={<RecipeDetails/>} />
            <Route path="/recipe-generator" exact element={<RecipeGenerator/>} />
          </Routes>
        </BrowserRouter>
      </div>
    </>
  )
}

export default App
