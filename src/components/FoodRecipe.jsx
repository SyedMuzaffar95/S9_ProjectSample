import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { pageStyles as styles } from "./styles";

const FoodRecipe = () => {
    const [food, setFood] = useState("");
    const [recipe, setRecipe] = useState(null);

    const getRecipe = () => {
        axios
            .get("https://www.themealdb.com/api/json/v1/1/search.php", {
                params: { s: food }
            })
            .then(res => {
                if (res.data.meals) {
                    setRecipe(res.data.meals[0]);
                } else {
                    alert("Recipe not found");
                    setRecipe(null);
                }
            })
            .catch(() => {
                alert("Unable to load recipe");
                setRecipe(null);
            });
    };

    return (
        <div style={styles.page}>
            <nav style={styles.nav}>
                <Link to="/" style={styles.link}>Weather</Link>
                <Link to="/population" style={styles.link}>Population</Link>
                <Link to="/gender" style={styles.link}>Gender</Link>
                <Link to="/institutions" style={styles.link}>Institutions</Link>
                <Link to="/water" style={styles.link}>Water</Link>
                <Link to="/recipe" style={styles.link}>Recipe</Link>
            </nav>

            <h2 style={styles.title}>Food Recipe</h2>

            <div style={styles.card}>
                <input
                    style={styles.input}
                    type="text"
                    placeholder="Enter Food Item"
                    onChange={(e) => setFood(e.target.value)}
                />

                <button style={styles.button} onClick={getRecipe}>
                    Get Recipe
                </button>

                {recipe && (
                    <>
                        <h2>{recipe.strMeal}</h2>
                        <p>{recipe.strInstructions.slice(0, 300)}...</p>
                    </>
                )}
            </div>
        </div>
    );
};

export default FoodRecipe;
