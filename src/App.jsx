import Counter from './Counter';
import './App.css'
import Batsman from './Batsman';
import Users from './Users';
import { Suspense } from 'react';
import Friends from './Friends';
import Posts from './Posts';
import Players from './Plyers';
import Counters from './Counters';
import ShowHideText from './Show';
import Apidata from './Apidata';


// const fetchUsers = fetch("https://jsonplaceholder.typicode.com/users")
// .then(res => res.json())


// const fetchFriends = async() => {
//   const res = await fetch("https://jsonplaceholder.typicode.com/users")
//   return res.json();

// }

// const fetchPosts = async() =>{
//   const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//   return res.json();
// }

const fetchList = fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())

function App() {

  // const postsPromise = fetchPosts();

  // const friendsPromise = fetchFriends();

  function handleClick() {
    alert("I am Clicked")
  }

  const handleClick3 = () => {
    alert("click 3")
  }

  const handlAdd5 = (num) => {
    const newNum = num + 5;
    alert(newNum);

  }

  return (
    <>

      <Suspense fallback={<h4>List Lodding ....</h4>}>
        <Apidata fetchList={fetchList}></Apidata>
      </Suspense>

      <h3>Vite + React</h3>
      {/* <Players></Players> */}
      <ShowHideText></ShowHideText>

      <Counters></Counters>





      {/* <Suspense fallback={<h4>Postts are coming .......</h4>}>
        <Posts postsPromise={postsPromise}></Posts>

      </Suspense> */}

      {/* <Suspense fallback={<h3>Loading.......</h3>}>
        <Users fetchUsers = {fetchUsers}></Users>
      </Suspense> */}

      {/* <Suspense fallback={<h3>Firends are coming for treat ......</h3>}>
        <Friends friendsPromise={friendsPromise}></Friends>
      </Suspense> */}

      <Batsman></Batsman>


      <Counter></Counter>
      {/* <button onClick="handleclick()">Click Me</button> */}
      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick2() { alert(("clicket 2")) }}>Click Me 2</button>
      <button onClick={handleClick3}>Click Me 3</button>
      <button onClick={() => alert("click 4")}>Click Me 4</button>
      <button onClick={() => handlAdd5(10)}>Click Me 5</button>

    </>
  )
}

export default App
