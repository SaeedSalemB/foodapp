import { useEffect, useState } from "react"
import styles from './fooddetails.module.css'

export default function FoodDetails({ foodId }) {
  const [food, setFood] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const URL = `https://api.spoonacular.com/recipes/${foodId}/information`
  const API_KEY = "38bcf30954a146228314c2505606cb47"

  useEffect(() => {
      async function fetchFood() {
        const res = await fetch(`${URL}?apiKey=${API_KEY}`)
        const data = await res.json()
        console.log(data)
        setFood(data)
        setIsLoading(false)
      }
    fetchFood()
  }, [foodId])

  return (
    <div className={styles.recipeCard}>
      <div>
        <h1>{food.title}</h1>
        <img src={food.image} alt="" />
        <div>
          <span>
            <strong>{food.readyInMinutes} Minutes</strong>
          </span>
          <span>
            <strong>Serves {food.servings}</strong>
          </span>
          <span>
            {food.vegetarian ? "Vegetarian" : "Non-Vegetarian"}
          </span>
          <span>
            {food.vegan ? "Vegan" : ""}
          </span>
        </div>
        <div>
          <span>{food.pricePerServing/100} Per serving</span>
        </div>
      </div>

      <h2>Ingredients</h2>
      {food.extendedIngredients?.map((item) => (
        <div>
          <img src={`https://spoonacular.com/cdn/ingredients_100x100/${item.image}`} alt={item.name} />
          <h3>{item.name}</h3>
          <h3>
            {item.amount} {item.unit}
          </h3>
        </div>
      ))}

      <div>
        <h2>Instructions</h2>
        <ol>
          {isLoading ? (
            <p>Loading...</p>
          ) : (
              food.analyzedInstructions[0].steps.map((step) => <li>{step.step}</li>)
          )
          }
        </ol>
      </div>
    </div>
  );
}