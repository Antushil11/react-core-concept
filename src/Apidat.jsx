export default function Listadata({lists}){
    return(
        <div className="card">
            <h1>name : {lists.name}</h1>
            <h2>City: {lists.address.city}</h2>
            <h2>Company name : {lists.company.name}</h2>
        </div>
    )
}