import React, { useState } from 'react'

const Sales = () => {

    const [cost, setcost] = useState(2000)

    function increament(){
        setcost(cost +1000)
    }
    function decreament(){
        if(cost>0){
        setcost(cost - 500)
        }
    }

  return (<div> 
        <h1>Cost: {cost}</h1>
        <div className="button-wrap">
            <button onClick={increament}>+</button>
            <button onClick={decreament}>-</button>
        </div>
        
    </div>
  )
}

export default Sales