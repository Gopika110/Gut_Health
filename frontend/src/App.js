import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import FoodSensitivity from "./pages/FoodSensitivity";
import Microbiome from "./pages/Microbiome";
import AIAnalysis from "./pages/AIAnalysis";
import Premium from "./pages/Premium";
import DietPlan from "./pages/DietPlan";
import FoodLog from "./pages/FoodLog";
import SymptomLog from "./pages/SymptomLog";
import Reports from "./pages/Reports";

function App() {

  return (
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/sensitivity" element={<FoodSensitivity />} />
        <Route path="/microbiome" element={<Microbiome />} />
        <Route path="/foodlog" element={<FoodLog />} />
        <Route path="/symptoms" element={<SymptomLog />} />
        <Route path="/ai" element={<AIAnalysis />} />
        <Route path="/premium" element={<Premium />} />
        <Route path="/diet" element={<DietPlan />} />
        <Route path="/reports" element={<Reports />} />

      </Routes>

    </BrowserRouter>
  );

}

export default App;