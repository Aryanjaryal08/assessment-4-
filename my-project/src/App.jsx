import React from 'react'
import { useState, useEffect } from 'react'
const App = () => {
  const [data, setdata] = useState([])
  const getdata = async () => {
    try {
      const a = await fetch("https://dummyjson.com/recipes")
      const b = await a.json()
      console.log(b.recipes)
      setdata(b.recipes)
    } catch (error) {
      console.log(error)
    }
  }
  useEffect(() => {
    getdata()
  }, [])
  return (
    <div>
      {data.map((each) => (
        <div key={each.id}>
          <img src={each.image} height="300" />
          <h2>{each.name}</h2>
          <p>instructions</p>
          <ol>{each.instructions.map((item) => {
            <li>{item}</li>
          })}
          </ol>
          <p>ingredients</p>
          <ul>
            {each.ingredients.map((item)=>{
              <li>{item}</li>
            })}
          </ul>
        </div>
      ))}
    </div>
  )
}
export default App
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Notfound from "./pages/Notfound";
import React from 'react'

const App = () => {
  return (
    <div>
      <BrowserRouter> // routing is enable 
        <Routes> // parent component 
         <Route exact path ="/home" element={<Home/>}/> // (exact) it used to deifne path and it should exactly matdched then                         display the page 
         <Route exact path ="/about" element={<About/>}/>
         <Route  path ="*" element={<Notfound/>}/> //  (*)it display default page 
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App