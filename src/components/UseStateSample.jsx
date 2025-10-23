import { useState } from "react"

function UseStateSample(){
    const [name,setName]=useState("Shifana")
    const [count,setCount]=useState(0)

    function handleChangeName(){
        setName("Akhila")
    }

    function handleIncrement(){
        setCount(count+1)
    }
    return(
        <div>
            <h1>name: {name}</h1>
            <button onClick={handleChangeName}>change</button>

            <h1>count: {count}</h1>
            <button>+</button>
        </div>
    )
}

export default UseStateSample