import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Employer from "./pages/employer";
import Showdata from "./pages/showdata";
import Edit from "./pages/edit";
function App(){
  return(
    <Router>
      <Routes>
        <Route path="/" element={<Employer/>}/>
        <Route path="/showdata" element={<Showdata/>}/> 
         <Route path="/edit/:id" element={<Edit/>}/>         
        </Routes>
        </Router>
        )
        }
export default App;