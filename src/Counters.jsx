import { useState } from "react"

export default function Counters(){

    const [plus,setPlus] = useState(0);

    const [mines,setMines] = useState(0);

    const [rester] = useState(0)

    const buttonRester = () =>{
        const updateRester = plus-plus;
        setPlus(updateRester)

    }

    

    const buttonPlus = ()=>{
        const uodaatePlus = plus + 1;
        setPlus(uodaatePlus)
    }

    const buttonMines = () =>{
        const updateMines = plus - 1 ;
        
        setPlus(updateMines)
    }

    return(
        <div className="card">
            <h2>Prictice - 1</h2>
            <h4>count :</h4>

            <h1> Run : {plus}</h1>

            <button onClick={buttonPlus}> +1</button>
            <button onClick={buttonMines}> -1</button>
            <button onClick={buttonRester}> Rester</button>
        </div>
    )
}