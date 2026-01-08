import { useState } from "react"

function Counter()
{
    const [number, setNumber] = useState(0)
    const [text, setText] = useState("")
    function increament() {setNumber(number+1)}

    return (
    <div>
        <p>The current Number is : {number}</p>
        <p>Press the button to increase the value.</p>
        <button onClick = {()=>{increament()}}>Increase</button> <br /><br />
        <input type="text"  value = {text} 
            onChange={(e)=>{setText(e.target.value)}}
        />
        <h1>{text}</h1>
    </div>
    )
}

export default Counter