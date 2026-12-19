const movies = [
  {
    id: 1,
    title: "Inception",
    year: 2010,
    genre: "Sci-Fi",
    director: "Christopher Nolan",
    rating: 8.8
  },
  {
    id: 2,
    title: "Interstellar",
    year: 2014,
    genre: "Sci-Fi",
    director: "Christopher Nolan",
    rating: 8.7
  },
  {
    id: 3,
    title: "The Dark Knight",
    year: 2008,
    genre: "Action",
    director: "Christopher Nolan",
    rating: 9.0
  },
  {
    id: 4,
    title: "Titanic",
    year: 1997,
    genre: "Romance",
    director: "James Cameron",
    rating: 7.9
  },
  {
    id: 5,
    title: "Avatar",
    year: 2009,
    genre: "Adventure",
    director: "James Cameron",
    rating: 7.9
  },
  {
    id: 6,
    title: "The Matrix",
    year: 1999,
    genre: "Sci-Fi",
    director: "Lana Wachowski, Lilly Wachowski",
    rating: 8.7
  },
  {
    id: 7,
    title: "Gladiator",
    year: 2000,
    genre: "Action",
    director: "Ridley Scott",
    rating: 8.5
  },
  {
    id: 8,
    title: "Joker",
    year: 2019,
    genre: "Drama",
    director: "Todd Phillips",
    rating: 8.4
  },
  {
    id: 9,
    title: "Forrest Gump",
    year: 1994,
    genre: "Drama",
    director: "Robert Zemeckis",
    rating: 8.8
  },
  {
    id: 10,
    title: "The Shawshank Redemption",
    year: 1994,
    genre: "Drama",
    director: "Frank Darabont",
    rating: 9.3
  }
];


import Movies from "./movies.jsx";

const App = () => {
  return (
    <div>
      {movies.map((cur) => {
        return <Movies filmi={cur} />
      })}
    </div>
  )
}

export default App;
