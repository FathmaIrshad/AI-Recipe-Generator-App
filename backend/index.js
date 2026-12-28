import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import {GoogleGenAI,Type} from '@google/genai';

dotenv.config();
const app=express();
app.use(express.json());
app.use(cors({origin:"*"}));
const PORT=process.env.port || 8000
const ai=new GoogleGenAI({});

const fetchDishImagery=async(recipeTitle)=>{
    const fallbackImage="https://pixabay.com/"
    try{
        const shortQuery = recipeTitle.split(" ").slice(-2).join(" ");
        const url=`https://pixabay.com/api/?key=${process.env.PIXABAY_API_KEY}&q=${encodeURIComponent(shortQuery)}&image_type=photo&category=food&orientation=horizontal`
        const res=await fetch(url)
        const data=await res.json();
        console.log('picture data:', data.hits?.[0]?.webformatURL);
        return data.hits?.[0]?.webformatURL || fallbackImage;    
    }catch(err){
        return fallbackImage;
    }
}
//Exact schema matching your recipes.json model
const recipeListSchema={
    type:Type.ARRAY,
    description:"List 4 recipes matching user's filters and ingredients",     
    items:{
        type:Type.OBJECT,
        properties:{
            id:{type:Type.STRING,description:"UNIQUE ID like ai_1,ai_2,.."},
            title:{type:Type.STRING},
            category:{type:Type.STRING,description:"Either 'Quick Meals' or 'Classics' "},
            isClassic:{type:Type.BOOLEAN},
            prepTimeMins:{type:Type.INTEGER},
            caloriesPerServing:{type:Type.INTEGER},
            baseServings:{type:Type.INTEGER},
            diet:{type:Type.STRING,description:"Either 'Vegetarian','High-Protein', or 'Vegan' "},
            ingredients:{
                type:Type.ARRAY,
                items:{
                    type:Type.OBJECT,
                    properties:{
                        name:{type:Type.STRING},
                        amount:{type:Type.NUMBER},
                        unit:{type:Type.STRING}
                    },
                    required:['name','amount','unit']
                }
            },
            steps:{
                type:Type.ARRAY,
                items:{
                    type:Type.STRING,
                }
            }
        },
        required:[
             "id",
            "title",
            "category",
            "isClassic",
            "prepTimeMins",
            "caloriesPerServing",
            "baseServings",
            "diet",
            "ingredients",
            "steps",
        ],
                
    }   
}

app.post('/api/generate-recipes',async(req,res)=>{
    try{
        const {ingredients=[],maxTime="Any Time",diet="Any Diet",mealType="All"}=req.body;  
        
        const content=`
            Generate 4 practical, delicious recipes using primarily these available ingredients : ${ingredients.join(", ")}
            Constraints:
                - Maximum cooking time: ${maxTime}
                - Meal Type: ${mealType}
                - Diet preference: ${diet}
                - Include realistic quantities and step-by-step instructions.
        `;
        const response=await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: content,
            config: {
                responseMimeType:"application/json",
                responseSchema:recipeListSchema
            }
        })
        const parsedData = JSON.parse(response.text);
        const recipesWithImages = await Promise.all(
            parsedData.map(async (recipe, idx) => {
                const imageUrl = await fetchDishImagery(recipe.title);
                return {
                    ...recipe,
                    id: `ai_${Date.now()}_${idx}`,
                    image: imageUrl,
                    };
            })
        );

        
        res.json(recipesWithImages);
    }catch(err){
        console.error('Error : ',err)
    }
})

app.listen(PORT,()=>console.log(`Server running on ${PORT}`));

   
               

  