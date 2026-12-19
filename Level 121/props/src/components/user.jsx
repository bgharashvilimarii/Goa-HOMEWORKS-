const UserCard = ({user,children}) => {
    return (
        <div>
            <p>name: {user.name}</p>
            <p>age: {user.age}</p>
            <p>city: {user.city}</p>
            { children }
        </div>
    )

}

export default UserCard;