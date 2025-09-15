import Counter from './Counter';
import './App.css'
import Batsman from './Batsman';

function App() {

  function handleClick(){
    alert("I am Clicked")
  }
  
  const handleClick3 = () =>{
    alert("click 3")
  }

  const handlAdd5= (num) => {
    const newNum = num + 5;
    alert(newNum);
  
  }

  return (
    <>
      
      <h3>Vite + React</h3>
      <Batsman></Batsman>

      <Counter></Counter>
      {/* <button onClick="handleclick()">Click Me</button> */}
      <button onClick={handleClick}>Click Me</button>
      <button onClick={function handleClick2(){alert(("clicket 2"))}}>Click Me 2</button>
      <button onClick={handleClick3}>Click Me 3</button>
      <button onClick={() => alert("click 4")}>Click Me 4</button>
      <button onClick={() => handlAdd5(10)}>Click Me 5</button>
      
    </>
  )
}

export default App
