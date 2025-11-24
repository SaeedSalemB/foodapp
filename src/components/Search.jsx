import { useEffect, useState } from "react"
import styles from './search.module.css'

const URL = "https://api.spoonacular.com/recipes/complexSearch"
const API_KEY = "38bcf30954a146228314c2505606cb47"


export default function Search({ foodData, setFoodData }) {
  const [query, setQuery] = useState("pizza");
  useEffect(() => {
      async function fetchFood() {
        const res = await fetch(`${URL}?apiKey=${API_KEY}&query=${query}`)
        const data = await res.json()
        setFoodData(data.results)
      }
    fetchFood()
  }, [query])

  return (
    <div className={styles.searchContainer}>
      <input
        className={styles.input}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        type="text"
      />
    </div>
  )
}
