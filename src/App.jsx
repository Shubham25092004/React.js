import './App.css'
import Calculator from './components/Calculator'

import ChangeHeading from './components/ChangeHeading'
import Counter from './components/Counter'
import ConditionalRendering from "./components/ConditionalRendering";
import "./App.css";
import { useState } from "react";

import TributePage from './components/TributePage'
import Assignment from './components/Assignment';
import singleUser from "./data/singleUser.js"
import DetalisUser from './components/DetalisUser';
function App(){
   const [theme, setTheme] = useState("light");
  function handleTheme() {
    console.log(theme);
    if (theme == "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }


return(

  <>

  <DetalisUser userData={singleUser} />
  <Assignment />
  
  <Calculator/>
  
  <ConditionalRendering />
   <Counter/>
    <ChangeHeading />
       <TributePage />
       


  </>
)

}


export default App