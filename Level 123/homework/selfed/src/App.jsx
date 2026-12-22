import { useState } from "react";
import Counter from "./components/counter.jsx";

const App = () => {
  const [number,setNumber] = useState(0)
  return <Counter number={number} setNumber={setNumber}/>


}

export default App;
