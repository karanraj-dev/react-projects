import { useState } from "react";


function App() {

  let[count,setCount] = useState(0);

  function increment(){
    setCount((prevcount) => prevcount + 1)
  }
  const decrement = (e) =>{
    console.log(e.target);
    count > 0 && setCount((prevcount) => prevcount - 1)
  }



  return (
    <>
      <button onClick={increment}>Increase</button>
      <button onClick={(e)=>{decrement(e)}}>Decrease</button>
      <h1>{count}</h1>
    </>
    
  )
  
  ;
}

export default App;
