import { useEffect, useState } from "react"

export default function Players() {

    const [Players, setPlyers] = useState([])

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json()
                .then(data => setPlyers(data))
            )
    }, [])
    return (
        <div className="card">
            <h4>Plyers :  {Players.length}</h4>

            <ol>
                {
                    Players.map(Player => <li>{Player.name}</li>)
                }
            </ol>
        </div>
    )
}