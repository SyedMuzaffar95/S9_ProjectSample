import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Temperature from "./components/Temperature";
import Population from "./components/Population";
import GenderPopulation from "./components/GenderPopulation";
import Institutions from "./components/Institutions";
import WaterResources from "./components/WaterResources";
import FoodRecipe from "./components/FoodRecipe";

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Temperature />} />
                <Route path="/population" element={<Population />} />
                <Route path="/gender" element={<GenderPopulation />} />
                <Route path="/institutions" element={<Institutions />} />
                <Route path="/water" element={<WaterResources />} />
                <Route path="/recipe" element={<FoodRecipe />} />
            </Routes>
        </Router>
    );
}

export default App;
