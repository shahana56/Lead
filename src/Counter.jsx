import React, { useState } from 'react'

function Counter() {

    const [count,setcount]=useState(0) //setcount >>set of function ,count >> variable not redeclare and modify 

    const increment =() => {
        setcount(count+1)
    }

    const decrement =() => {
        setcount(count-1)
    }

    const reset =() =>{
         setcount(0)
    }
return (
    <div>
        <h1>Counter Application</h1>
        <h2>{count}</h2>
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        <button onClick={reset}>Reset</button>
    </div>
  )
}

export default Counter