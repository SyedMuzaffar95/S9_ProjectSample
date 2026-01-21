import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { pageStyles as styles } from "./styles";

const Institutions = () => {
    const [city, setCity] = useState("");
    const [schools, setSchools] = useState([]);

    const getInstitutions = async () => {
        const query = `
        [out:json];
        area["name"="${city}"]->.searchArea;
        node["amenity"="school"](area.searchArea);
        out;
        `;
        const result = await axios.post(
            "https://overpass-api.de/api/interpreter",
            query
        );

        setSchools(result.data.elements);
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

            <h2 style={styles.title}>Educational Institutions</h2>

            <div style={styles.card}>
                <input
                    style={styles.input}
                    type="text"
                    placeholder="Enter City Name"
                    onChange={(e) => setCity(e.target.value)}
                />
                <button style={styles.button} onClick={getInstitutions}>
                    Find Institutions
                </button>

                {schools.length > 0 &&
                    schools.map((s, index) => (
                        <h3 key={index}>{s.tags.name}</h3>
                    ))}
            </div>
        </div>
    );
};

export default Institutions;
