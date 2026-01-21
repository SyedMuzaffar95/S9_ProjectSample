import React, { useState } from "react";
import { Link } from "react-router-dom";
import { pageStyles as styles } from "./styles";

// Sample dataset to replace invalid API
const genderDataset = {
    hyderabad: { male: "4.7 Million", female: "4.3 Million" },
    mumbai: { male: "12.4 Million", female: "11.6 Million" },
    delhi: { male: "9.0 Million", female: "8.1 Million" },
    chennai: { male: "4.4 Million", female: "4.1 Million" },
    bangalore: { male: "6.1 Million", female: "5.9 Million" }
};

const GenderPopulation = () => {
    const [city, setCity] = useState("");
    const [genderData, setGenderData] = useState(null);

    const getGenderInfo = () => {
        const key = city.toLowerCase();

        if (genderDataset[key]) {
            setGenderData(genderDataset[key]);
        } else {
            alert("Gender data not available for this city");
            setGenderData(null);
        }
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

            <h2 style={styles.title}>Gender Population</h2>

            <div style={styles.card}>
                <input
                    style={styles.input}
                    type="text"
                    placeholder="Enter City Name"
                    onChange={(e) => setCity(e.target.value)}
                />
                <button style={styles.button} onClick={getGenderInfo}>
                    Get Gender Data
                </button>

                {genderData && (
                    <>
                        <h2>Male: {genderData.male}</h2>
                        <h2>Female: {genderData.female}</h2>
                    </>
                )}
            </div>
        </div>
    );
};

export default GenderPopulation;
