const Form = ({setNewStudents}) => {
    return (
        <form onSubmit={(e) => {
            e.preventDefault()
            setNewStudents(prev => {
                if(e.target.name.value === "") {
                    return prev
                }else if(prev.includes(e.target.name.value && e.target.age.value)) {
                    return prev
                }else {
                    return [...prev, {name :e.target.name.value, age: e.target.age.value}]
                }

            }

            )
        }}>
            <input type="text" name="name" placeholder="Enter Your Name: "/>
            <input type="text" name="age" placeholder="Enter Your Age: "/>
            <button>Sybmit</button>
        </form>


    )

}

export default Form;