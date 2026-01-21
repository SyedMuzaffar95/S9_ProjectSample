import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Temperature = () => {
    const [temp, setTemp] = useState(null);
    const [city, setCity] = useState("");

    const getWeather = () => {
        if (!city) return;

        axios
            .get("https://geocoding-api.open-meteo.com/v1/search", {
                params: { name: city, count: 1 },
            })
            .then((res) => {
                const { latitude, longitude } = res.data.results[0];
                return axios.get("https://api.open-meteo.com/v1/forecast", {
                    params: { latitude, longitude, current_weather: true },
                });
            })
            .then((res) => setTemp(res.data.current_weather.temperature))
            .catch(() => alert("City not found"));
    };

    return (
        <div style={styles.page}>
            
            {/* Navigation */}
            <nav style={styles.nav}>
                <Link to="/" style={styles.link}>Main Page</Link>
                <Link to="/population" style={styles.link}>Population</Link>
                <Link to="/gender" style={styles.link}>Gender Data</Link>
                <Link to="/institutions" style={styles.link}>Institutions</Link>
                <Link to="/water" style={styles.link}>Water Resources</Link>
                <Link to="/recipe" style={styles.link}>Food Recipe</Link>
            </nav>

            <h2 style={styles.title}>Weather Check</h2>

            <div style={styles.card}>
                <input
                    type="text"
                    placeholder="Enter city name"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    style={styles.input}
                />

                <button onClick={getWeather} style={styles.button}>
                    Check Weather
                </button>

                {temp !== null && (
                    <h1 style={styles.temp}>The Temperature is {temp} °C</h1>
                )}
            </div>
        </div>
    );
};

const styles = {
    page: {
        minHeight: "100vh",
        backgroundColor: "#fc6704",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "50px",
        fontFamily: "Inter, Arial, sans-serif",
    },

    nav: {
        display: "flex",
        gap: "20px",
        marginBottom: "20px",
        flexWrap: "wrap",
        justifyContent: "center",
    },

    link: {
        textDecoration: "none",
        color: "#4b5563",
        backgroundColor: "#e5e7eb",
        padding: "8px 14px",
        borderRadius: "8px",
        fontWeight: "600",
        transition: "0.2s",
    },

    title: {
        color: "#0a0f17",
        fontSize: "28px",
        marginBottom: "25px",
        fontWeight: "700",
    },

    card: {
        backgroundColor: "#ffffff",
        width: "340px",
        padding: "28px",
        borderRadius: "16px",
        boxShadow: "0px 8px 20px rgba(0,0,0,0.08)",
        textAlign: "center",
    },

    input: {
        width: "100%",
        padding: "12px",
        borderRadius: "10px",
        border: "1px solid #d1d5db",
        fontSize: "16px",
        marginBottom: "16px",
        outline: "none",
        backgroundColor: "#f9fafb",
        color: "#1567ed",
    },

    button: {
        width: "100%",
        padding: "12px",
        backgroundColor: "#151616",
        border: "none",
        borderRadius: "10px",
        color: "#fff",
        fontWeight: "600",
        fontSize: "16px",
        cursor: "pointer",
        transition: "0.2s",
    },

    temp: {
        marginTop: "20px",
        fontSize: "36px",
        color: "#151616",
        fontWeight: "700",
    },
};

export default Temperature;
