const Movies = (props) => {
    console.log(props)
    return (
        <div>
            <h1>Movie name: {props.filmi.title}</h1>
            <p>Movies genre: {props.filmi.genre}</p>
            <p>Movies director: {props.filmi.director}</p>
            <p>Movies rating: {props.filmi.rating}</p>
        </div>
    )
}


export default Movies;