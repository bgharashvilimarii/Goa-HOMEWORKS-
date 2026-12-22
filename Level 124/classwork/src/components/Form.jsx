const Form = ({setNewStudent,setStudent,newStudents}) => {
    return (
        <form onSubmit={(e) => {
            e.preventDefault()
            setStudent(prev => {
                if(e.target.name.value === "") {
                    return prev
                }else{
                    return [...prev, {name : e.target.name.value, age: e.target.age.value}]
                }
                })
        }}>
        <input type="text" name="name" />
        <input type="text" name="age" />
        <button>onSubmit</button>

        </form>
    )

}

export default Form;