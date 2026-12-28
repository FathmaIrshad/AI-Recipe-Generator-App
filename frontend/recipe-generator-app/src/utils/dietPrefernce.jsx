export const dietPrefernce=(diet)=>{
    diet=diet.toLowerCase()
    switch(diet){
        case "vegetarian":
            return "green-tag tag";
        case "high-protein":
            return "brown-tag tag";
        case "vegan":
            return "orange-tag tag";
        break;
    }
}