import React, { useState } from 'react'
import Navbars from './Navbars'
import Footer from './Footer'
import Register from './Register'
import Login from './Login'
import Counter from './Counter'
function App() {

  const[select,setselect] = useState("one")

  const select1 = () =>{
     switch(select){
      case "one":
        return <Register></Register>
      case "two":
        return <Login></Login>  
      case "three":
        return <Counter></Counter>
      }
  }
  return (
    <div>
      <Navbars></Navbars>
      <button onClick={() => setselect("one")}>Register</button>
      <button onClick={() => setselect("two")}>Login</button>
      <button onClick={() => setselect("three")}>Counter</button>
      <div>
        {select1()}
      </div>
      
    </div>
  )
}

export default App