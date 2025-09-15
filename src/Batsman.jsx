import { useState } from "react"

export default function Batsman(){
    const [runs , setRuns] = useState(0)

    const [sixes , setSixes] = useState(0)

    const handleSingle = () => {
        const updateRuns = runs +1;

        setRuns(updateRuns)

    }

    const handleSix = () =>{
        const updatesix = runs + 6;
        const updateSixes = sixes + 1;
        setSixes(updateSixes)
        setRuns(updatesix)
    }



    return(
        <div>
            <h3>Player: bangla Batsman</h3>
            <p><small>Six: {sixes}</small></p>
            {
                runs > 50 && <p>You score 50</p>
            }
            <h1>Score: {runs}</h1>

            <button onClick={handleSingle}>Singles</button>
            <button>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}