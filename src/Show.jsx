import { useState } from "react"


export default function ShowHideText() {

    const [hide, setHide] = useState(false)

    const buttonHide = () => {
        
        setHide(prevStare => !prevStare)
    }


    return (

        <div className="card">
            

            
            <button onClick={buttonHide}>
                {hide? 'Hide' : 'Show'} Text
            </button>

           
            {hide && <p>Hello, React Learner</p>}
        </div>

    )
}