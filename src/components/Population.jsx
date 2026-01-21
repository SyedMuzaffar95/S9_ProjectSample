import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { pageStyles as styles } from "./styles";

const Population = () => {
    const [city, setCity] = useState("");
    const [population, setPopulation] = useState(null);

    const getPopulation = () => {
        axios
            .get("https://geodb-free-service.wirefreethought.com/v1/geo/cities", {
                params: { namePrefix: city, limit: 1 }
            })
            .then(res => setPopulation(res.data.data[0].population))
            .catch(() => alert("City not found"));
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

            <h2 style={styles.title}>City Population</h2>

            <div style={styles.card}>
                <input
                    style={styles.input}
                    type="text"
                    value={city}
                    placeholder="Enter City Name"
                    onChange={(e) => setCity(e.target.value)}
                />

                <button style={styles.button} onClick={getPopulation}>
                    Find Population
                </button>

                {population && <h2>Population: {population}</h2>}
            </div>
        </div>
    );
};

export default Population;
