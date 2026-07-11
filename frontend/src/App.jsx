import { useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import './App.css'
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Student from "./student";
import Navbar from "./components/Navbar";


function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route 
          path="/" 
          element={
            <h1 className="text-center mt-5">
              CRUD Application
            </h1>
          } 
        />

        <Route 
          path="/student" 
          element={
            <Student />
          } 
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;