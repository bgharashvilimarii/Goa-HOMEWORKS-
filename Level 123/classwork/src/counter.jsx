import { useState } from "react"

const Counter = () => {
    let [number,setNumber] = useState(10)

    const click = () => {
        setNumber(number++)
    }


    return (
        <div>
            <p>count: {number}</p>
            <button onClick={click}>+1</button>
        </div>
    )
}

export default Counter;