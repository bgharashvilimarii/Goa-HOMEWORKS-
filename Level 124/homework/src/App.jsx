import { useState } from "react";
import Students from "./components/students.jsx";
import Form from "./components/Form.jsx";

const App = () => {

  const [students,setStudens] = useState([
  { id: 1, name: "გიორგი", age: 20 },
  { id: 2, name: "ანა", age: 19 }
])
  const [newStudent, setNewStudent] = useState({
  name: "",
  age: ""
})
  return (
    <>
      <Students students = {students} setStudens = {setStudens}/>
      <Form newStudent = {newStudent} setNewStudent = {setNewStudent}/>
    
    </>
  )

   
}

export default App;