import { useState } from "react"
import Form from "./components/Form.jsx";
import Students from "./components/students.jsx"; 

const App = () => {

  const [students, setStudents] = useState([
    { id: 1, name: "გიორგი", age: 20 },
    { id: 2, name: "ანა", age: 19 }
  ]);
  const [newStudent, setNewStudent] = useState({
    name: "",
    age: ""
  });
  return (
    <>
      <Students students={students} setStudents = {setStudents}/>
      <Form setNewStudent = {setNewStudent} setStudent={setStudents} newStudent = {newStudent}/>
    </>

  )



}

export default App;