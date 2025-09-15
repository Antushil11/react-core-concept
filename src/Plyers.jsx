import { useEffect, useState } from "react"

export default function Players(){

    const [Plyers,setPlyers] = useState([])

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(res => res.json()
        .then(data => setPlyers(data))
    )
    }, [])
    return(
        <div className="card">
            <h4>Plyers all:  {Plyers.length}</h4>
        </div>
    )
}