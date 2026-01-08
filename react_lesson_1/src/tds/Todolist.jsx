import { useState } from "react";

function Todolist()
{
    const [list_arr, setList] = useState([])
    const [inputValue, setInput] = useState("")

    function handleAdd() 
    {
        if (inputValue.trim() !== "")
        {
            setList([...list_arr, inputValue])
            setInput("")
        }
    }

    return (
        <div>
            <input 
                type="text" 
                value={inputValue} 
                placeholder="Add a somthing you want to do to the list_arr"
                onChange={(e)=> {setInput(e.target.value)}}
                
            /> <br /><br />
            
            <button onClick = {()=>
                {
                   handleAdd()
                }}>
            Add</button> <br /><br />
            <p>To Do List !</p>
            {list_arr.map((item) => {return <li>{item}</li>})}


        </div>
    )
}

export default Todolist