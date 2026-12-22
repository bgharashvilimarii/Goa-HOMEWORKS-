const Students = ({students,setStudents}) => {
    return (
        <div>
            <p>studens: {students.length}</p>
            {
                products.length === 0 ? "students list is empty":
                students.map((cur,i) => {
                    return (
                        <div key={i}>
                            <p>{cur.name}</p>
                            <p>{cur.age}</p>
                            <button onClick={() => {
                                return setStudents(students.filter(value => value.name !== cur.name))
                            }}>delate</button>
                        </div>
                    )
                })
            }
        </div>
    )

}

export default Students;