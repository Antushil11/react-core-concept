import { use } from "react"
import Listadata from "./Apidat"

export default function Apidata({fetchList}){

    const list = use(fetchList)
    console.log(list)
    return(
        <div className="card">
            <h1>list see : {list.length}</h1>

            {
                list.map(lists => <Listadata lists={lists}></Listadata>)
            }
        </div>
    )

}