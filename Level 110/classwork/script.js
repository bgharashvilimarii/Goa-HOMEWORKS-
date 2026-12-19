const form = document.querySelector("form")
const favs = document.getElementById("favs")
const errmassige = document.getElementById("errmassige")
const moviesdiv = document.getElementById("moviesdiv")

const movieslist = []
// let favsstorage = JSON.parse(localStorage.getItem())


const showmovies = (data) => {
    data.forEach(movie => {                   
        moviesdiv.innerHTML += `
        <div id="div">
        <h1>${movie.name}</h1>
         <img src="${movie.image.original}" alt="" width="130px" height="120px">
         <button>Description</button>
         </div>
        `
        
    })
}
function allmovies() {
        fetch("https://api.tvmaze.com/shows")
        .then(res => res.json())
        .then(data => {
            showmovies(data)
        }).catch(err => {console.log(err)
        errmassige.textContent = err
        }
    )

}
allmovies()

form.addEventListener("submit", (e) => {
    e.preventDefault()
    const moviename = form.input.value.toLowerCase()

    const searchproducts = movieslist.filter(movie => 
        movie.name.toLowerCase().includes(moviename)
    )
    allmovies(searchproducts)




})






